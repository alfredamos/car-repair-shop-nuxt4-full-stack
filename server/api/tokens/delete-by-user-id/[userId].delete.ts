import {HttpError} from "http-errors";
import {tokenService} from "#server/services/Token.service";

export default defineEventHandler(async (event) => {
    try{
        //----> Get the user-id from event params.
        const userId = getRouterParam(event, "userId") as string;

        //----> Delete all invalid-tokens associated with this user-id.
        return tokenService.deleteInvalidTokenByUserId(userId);
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }

});