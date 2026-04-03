import {TokenUncheckedCreateInput} from "~/generated/prisma/models/Token";
import {ResponseMessage} from "#server/utils/responseMessage";

export interface ITokenService {
    createToken(request: TokenUncheckedCreateInput): Promise<void>;
    deleteAllInvalidTokens(): Promise<ResponseMessage>;
    deleteInvalidTokenByUserId(userId: string): Promise<ResponseMessage>;
    revokeAllValidTokensByUserId(userId: string): Promise<void>;
}