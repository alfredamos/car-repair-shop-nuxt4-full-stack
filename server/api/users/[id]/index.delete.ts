import {HttpError} from "http-errors";
import {userService} from "#server/services/user.service";

export default defineEventHandler(async (event) => {
    try{
        //----> Get the user id from event params.
        const id = getRouterParam(event, "id") as string;

        //----> Delete the user associated with the giving email.
        return userService.deleteUserById(id);
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }

});