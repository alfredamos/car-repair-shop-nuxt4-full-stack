import {HttpError} from "http-errors";
import {userService} from "#server/services/user.service";

export default defineEventHandler(async (event) => {
    try{
        //----> Get the user email from event params.
        const email = getRouterParam(event, "email") as string;

        //----> Get the user associated with the giving email.
        return userService.getUserByEmail(email);
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }

});