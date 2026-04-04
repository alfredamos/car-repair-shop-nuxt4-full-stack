import {authService} from "#server/services/Auth.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event) => {
    try{
        //----> Refresh the user token.
        return authService.refreshUserToken(event);
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }

});