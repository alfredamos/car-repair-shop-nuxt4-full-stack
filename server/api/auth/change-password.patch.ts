import {loginUserSchema} from "#shared/auth.validation";
import {authService} from "#server/services/AuthService.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event) => {
    try{
        //----> Get the login data from the request body.
        const body = await readValidatedBody(event, loginUserSchema.parse);

        //----> Login the user.
        return authService.loginUser(body, event);
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }

});