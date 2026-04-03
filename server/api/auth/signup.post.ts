import {signupUserSchema} from "#shared/auth.validation";
import {authService} from "#server/services/AuthService.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event) => {
    try{
        //----> Get the signup data from the request body.
        const body = await readValidatedBody(event, signupUserSchema.parse);

        //----> Signup the new user.
        return authService.signupUser(body);
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }

});