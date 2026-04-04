import {editProfileUserSchema} from "#shared/auth.validation";
import {authService} from "#server/services/Auth.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event) => {
    try{
        //----> Get the edit user profile data from the request body.
        const body = await readValidatedBody(event, editProfileUserSchema.parse);

        //----> Edit the user profile.
        return authService.editUserProfile(body);
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }

});