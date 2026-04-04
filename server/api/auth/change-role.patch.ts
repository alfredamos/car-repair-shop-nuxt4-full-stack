import {changeUserRoleSchema} from "#shared/auth.validation";
import {authService} from "#server/services/Auth.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event) => {
    try{
        //----> Get the change role data from the request body.
        const body = await readValidatedBody(event, changeUserRoleSchema.parse);

        //----> Change the user role.
        return authService.changeUserRole(body, event);
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }

});