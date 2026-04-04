import {userService} from "#server/services/user.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event) => {
    try{
        //----> Fetch all users.
        return userService.getAllUsers();
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }

});