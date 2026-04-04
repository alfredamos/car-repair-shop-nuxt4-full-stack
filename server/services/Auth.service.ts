import {IAuthService} from "#server/services/IAuth.service";
import {H3Event} from "h3";
import {ChangeUserPassword, ChangeUserRole, EditUserProfile, LoginUser, SignupUser} from "~~/shared/auth.validation";
import {fromUserToUserDto, UserDto} from "~~/shared/userDto.model";
import {UserSession} from "~~/shared/UserSession.model";
import {ResponseMessage} from "../utils/responseMessage";
import bcrypt from "bcryptjs"
import {StatusCodes} from "http-status-codes";
import {prisma} from "#server/db/prisma.db";
import {fromEditUserToUser} from "#server/utils/fromEditUserProfileToUser";
import {fromSignupUserToUser} from "#server/utils/fromSignupUserToUser";
import {TokenJwt} from "#shared/tokenJwt.model";
import jwt from "jsonwebtoken";
import {JwtPayload} from "#shared/jwtPayload.model";
import {emptyJwtPayload} from "#server/utils/emptyJwtPayload";
import {CookieParam} from "#server/utils/cookieParam.util";
import {emptyUserSession} from "#server/utils/emptyUserSession";
import {Role, TokenType, User} from "~/generated/prisma/client";
import {TokenUncheckedCreateInput} from "~/generated/prisma/models/Token";
import {tokenService} from "#server/services/Token.service";
import {AuthParam} from "#server/utils/authParam.util";

class AuthService implements IAuthService {
    async changeUserPassword(request: ChangeUserPassword): Promise<ResponseMessage> {
        //----> Check for password match.
        if (this.passwordNotMatch(request.confirmPassword, request.newPassword)){
            throw createError({status: StatusCodes.BAD_REQUEST, message: "Passwords do not match."});
        }

        //----> Check for existing of user.
        const user = await this.getUserByEmail(request.email)

        //----> Check for valid password.
        if (await this.passwordNotValid(request.password, user.password)){
            throw createError({status: StatusCodes.BAD_REQUEST, message: "Invalid credentials!"});
        }

        //----> Hash the new password.
        const hashedPassword = await bcrypt.hash(request.newPassword, 12);

        //----> Update the user-detail in db.
        await prisma.user.update({where: {email: request.email}, data: {...user, password: hashedPassword}});

        //----> Send back response.
        return new ResponseMessage("Password changed successfully.", "success", StatusCodes.OK);
    }

    async changeUserRole(request: ChangeUserRole, event: H3Event): Promise<ResponseMessage> {
        //----> Get the user-session.
        const session = this.getUserSession(event);

        //----> Check for valid user-session.
        if (!session.isAdmin) throw createError({status: StatusCodes.FORBIDDEN, message: "You are not permitted to perform this action!"});

        //----> Check for existing of user.
        const user = await this.getUserByEmail(request.email);

        //----> Change the user-role.
        const userRole = user.role === Role.User ? Role.Admin : Role.User;

        //----> Update the user-details in db.
        await prisma.user.update({where: {email: request.email}, data: {...user, role: userRole}});

        //----> Send back response.
        return new ResponseMessage("User role changed successfully.", "success", StatusCodes.OK);
    }

    async editUserProfile(request: EditUserProfile): Promise<ResponseMessage> {
        //----> Check for existing of user.
        const user = await this.getUserByEmail(request.email);

        //----> Check for valid password.
        if (await this.passwordNotValid(request.password, user.password)){
            throw createError({status: StatusCodes.BAD_REQUEST, message: "Invalid credentials!"});
        }

        //----> Get the user from edit-user-profile request.
        request.password = user.password;
        const userToEdit = fromEditUserToUser(request, user!.id);
        await prisma.user.update({where: {email: request.email}, data: userToEdit});

        //----> Send back response.
        return new ResponseMessage("Profile updated successfully.", "success", StatusCodes.OK);
    }

    async getCurrentUser(event: H3Event): Promise<UserDto> {
        //----> Get the user-session.
        const session = this.getUserSession(event);

        //----> Check for null session.
        if (!session){
            throw createError({status: StatusCodes.UNAUTHORIZED, message: "You have not logged in!"});
        }

        //----> Get the current user.
        const user = await this.getUserByEmail(session.email);

        //----> Send back response.
        return fromUserToUserDto(user)
    }

    async loginUser(request: LoginUser, event: H3Event): Promise<UserSession> {
        //----> Check for existence of user.
        const user = await this.getUserByEmail(request.email);

        //----> Check for valid password.
        if (await this.passwordNotValid(request.password, user.password)){
            throw createError({status: StatusCodes.UNAUTHORIZED, message: "Invalid credentials!"});
        }

        //----> Get the token-jwt from user.
        const tokenJwt = this.makeTokenJwtFromUser(user);

        //----> Generate tokens and cookies and receive user-session.
        return await this.generateTokensAndCookies(event, tokenJwt);
    }

    async logoutUser(event: H3Event): Promise<UserSession> {
        //----> Delete all cookies.
        this.deleteCookie(event, CookieParam.accessTokenName, CookieParam.accessTokenPath);
        this.deleteCookie(event, CookieParam.refreshTokenName, CookieParam.refreshTokenPath);

        //----> Get the user-session.
        const session = this.getUserSession(event);

        //----> Check for null session.
        if (!session){
            return emptyUserSession;
        }

        //----> Revoke all valid tokens.
        await tokenService.revokeAllValidTokensByUserId(session.id);

        //----> Send back response.
        return emptyUserSession;
    }

    async refreshUserToken(event: H3Event): Promise<UserSession> {
        //----> Get the refresh-token.
        const refreshToken = this.getCookie(event, CookieParam.refreshTokenName);

        //----> Check for null refresh-token.
        if (!refreshToken) return emptyUserSession;

        //----> Validate refresh-token.
        const jwtPayload = this.validateToken(refreshToken);

        //----> Check for valid jwt-payload.
        if (!jwtPayload || jwtPayload.expiration <  Date.now()) return emptyUserSession;

        //----> Get token-jwt from jwt-payload.
        const tokenJwt = this.makeTokenJwtFromJwtPayload(jwtPayload);

        //----> Generate tokens and cookies.
        return await this.generateTokensAndCookies(event, tokenJwt);
    }

    async signupUser(request: SignupUser): Promise<ResponseMessage> {
        //----> Check for password match.
        if (this.passwordNotMatch(request.confirmPassword, request.password)){
            throw createError({status: StatusCodes.BAD_REQUEST, message: "Passwords do not match."});
        }

        //----> Check for existence of user.
        const user = await prisma.user.findUnique({where: {email: request.email}});
        if (user){
            throw createError({status: StatusCodes.UNAUTHORIZED, message: "Invalid credentials!"});
        }

        //----> Hash the password.
        request.password = await bcrypt.hash(request.password, 12);

        //----> Get the user from signup-user request.
        const userToCreate = fromSignupUserToUser(request);

        //----> Insert the user in db.
        await prisma.user.create({data: userToCreate});

        //----> Send back response.
        return new ResponseMessage("User created successfully.", "success", 200);
    }

    async generateTokensAndCookies(event: H3Event, tokenJwt: TokenJwt): Promise<UserSession>{
        //----> Revoke all valid tokens.
        await tokenService.revokeAllValidTokensByUserId(tokenJwt.id);

        //----> Generate access-token and store it in cookie.
        const accessToken = this.generateToken(tokenJwt, AuthParam.accessTokenExpiresIn);
        this.makeCookie(event, CookieParam.accessTokenName, accessToken, CookieParam.accessTokenPath, CookieParam.accessTokenExpiresIn);

        //----> Generate refresh-token and store it in db.
        const refreshToken = this.generateToken(tokenJwt, AuthParam.refreshTokenExpiresIn);
        this.makeCookie(event, CookieParam.refreshTokenName, refreshToken, CookieParam.refreshTokenPath, CookieParam.refreshTokenExpiresIn);

        //----> Make token-object and store it in db.
        const tokenObject = this.makeTokenObject(accessToken, refreshToken, tokenJwt.id);
        await tokenService.createToken(tokenObject);

        //----> Make user-session and send it back.
        return this.makeUserSession(tokenJwt, accessToken);
    }

    getUserSession(event: H3Event): UserSession{
        //----> Get the access-token.
        const accessToken = this.getCookie(event, CookieParam.accessTokenName);

        //----> Check for null token.
        if (!accessToken) return emptyUserSession;

        //----> Validate user-session.
        const jwtPayload = this.validateToken(accessToken);

        //----> Check for invalid jwt-payload.
        if(!jwtPayload || jwtPayload.expiration < Date.now()) return emptyUserSession;

        //----> Get the token-jwt from jwt-payload.
        const tokenJwt = this.makeTokenJwtFromJwtPayload(jwtPayload);

        //----> Make user-session and send it back.
        return this.makeUserSession(tokenJwt, accessToken);
    }

    validateToken(token: string): JwtPayload {
        //----> Check for null token.
        if(!token) {
            return emptyJwtPayload;
        }

        //----> Validate token.
        const tokenPayload = jwt.verify(token, process.env.JWT_TOKEN_KEY!) as JwtPayload;

        //----> Check if the token is expired
        if(!tokenPayload || tokenPayload.expiration < Date.now()){
            return emptyJwtPayload;
        }

        //----> Send back response.
        return tokenPayload;
    }

    private async getUserByEmail(email: string) {
        //----> Fetch the user with the given email.
        const user = await prisma.user.findUnique({where: {email}});

        //----> Check for null user.
        if(!user) throw createError({status: StatusCodes.NOT_FOUND, message: "User not found."});

        //----> Send back response.
        return user;
    }

    private passwordNotMatch(passwordOne: string, passwordTwo: string): boolean {
        return passwordOne.normalize() !== passwordTwo.normalize();
    }

    private async passwordNotValid(rawPassword: string, encodedPassword: string){
        return ! await bcrypt.compare(rawPassword, encodedPassword);
    }

    private generateToken(tokenJwt: TokenJwt, expiresIn: number): string{
        return jwt.sign(tokenJwt, process.env.JWT_TOKEN_KEY!, {expiresIn});
    }

    private getCookie(event: H3Event, cookieName: string): string{
        const cookie = getCookie(event, cookieName);

        //----> Check for null cookie.
        if(!cookie) return "";

        //----> Return the cookie
        return cookie;
    }

    private makeCookie(event: H3Event, cookieName: string, cookieValue: string, cookiePath: string, cookieExpiresIn: number){
        setCookie(event, cookieName, cookieValue, {
            httpOnly: true,
            path: cookiePath,
            secure: process.env.NODE_ENV === "production",
            maxAge: cookieExpiresIn,
            sameSite: "strict"
        })
    }

    private deleteCookie(event: H3Event, cookieName: string, cookiePath: string){
        this.makeCookie(event, cookieName, "", cookiePath, 0);
    }

    private makeTokenJwtFromUser(user: User): TokenJwt{
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    }

    private makeTokenJwtFromJwtPayload(payload: JwtPayload): TokenJwt {
        return {
            id: payload.id,
            name: payload.name,
            email: payload.email,
            role: payload.role
        }
    }

    private makeUserSession(tokenJwt: TokenJwt, accessToken: string): UserSession{
        return {
            ...tokenJwt,
            accessToken,
            isLoggedIn: !!tokenJwt,
            isAdmin: tokenJwt.role === Role.Admin
        }
    }

    private makeTokenObject(accessToken: string, refreshToken: string, userId: string): TokenUncheckedCreateInput {
        return {
            accessToken,
            refreshToken,
            tokenType: TokenType.Bearer,
            expired: false,
            revoked: false,
            userId
        }
    }

}

export const authService = new AuthService();