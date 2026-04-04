import {HttpError} from "http-errors";
import {tokenService} from "#server/services/Token.service";

export default defineEventHandler(async (event) => {
    try{
        //----> Delete all invalid-tokens.
        return tokenService.deleteAllInvalidTokens();
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }

});