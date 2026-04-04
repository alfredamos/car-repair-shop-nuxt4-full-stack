import {ITokenService} from "#server/services/IToken.service";
import { TokenUncheckedCreateInput } from "~/generated/prisma/models";
import { ResponseMessage } from "../utils/responseMessage";
import {prisma} from "#server/db/prisma.db";

class TokenService implements ITokenService {
    async createToken(request: TokenUncheckedCreateInput): Promise<void> {
        //----> Create a new token.
        await prisma.token.create({data: {...request}});
    }

    async deleteAllInvalidTokens(): Promise<ResponseMessage> {
        //----> Delete all invalid tokens.
        await prisma.token.deleteMany({where: {expired: true, revoked: true}})
        return new ResponseMessage("All invalid tokens deleted successfully.", "success", 200);
    }

    async deleteInvalidTokenByUserId(userId: string): Promise<ResponseMessage> {
        //----> Delete all invalid tokens.
        await prisma.token.deleteMany({where: {expired: true, revoked: true, userId}})
        return new ResponseMessage("All invalid tokens deleted successfully.", "success", 200);
    }

    async revokeAllValidTokensByUserId(userId: string): Promise<void> {
        //----> Revoke all valid tokens.
        await prisma.token.updateMany({where: {expired: false, revoked: false, userId}, data: {expired: true, revoked: true}});
    }

}

export const tokenService = new TokenService();