import {changeUserPasswordSchema} from "#shared/auth.validation";
import {authService} from "#server/services/Auth.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event) => {
    try{
        //----> Get the change password data from the request body.
        const body = await readValidatedBody(event, changeUserPasswordSchema.parse);

        //----> Change the user password.
        return authService.changeUserPassword(body);
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }

});