import {ChangeUserPassword, ChangeUserRole, EditUserProfile, LoginUser, SignupUser} from "#shared/auth.validation";
import {ResponseMessage} from "#server/utils/responseMessage";
import {UserSession} from "#shared/UserSession.model";
import {H3Event} from "h3";
import {UserDto} from "#shared/userDto.model";

export interface IAuthService {
    changeUserPassword(changeUserPassword: ChangeUserPassword): Promise<ResponseMessage>
    changeUserRole(changeUserRole: ChangeUserRole, event: H3Event): Promise<ResponseMessage>
    editUserProfile(editUserProfile: EditUserProfile): Promise<ResponseMessage>
    getCurrentUser(event: H3Event): Promise<UserDto>
    loginUser(loginUser: LoginUser, event: H3Event): Promise<UserSession>
    logoutUser(event: H3Event): Promise<UserSession>
    refreshUserToken(event: H3Event): Promise<UserSession>
    signupUser(signupUser: SignupUser): Promise<ResponseMessage>
}