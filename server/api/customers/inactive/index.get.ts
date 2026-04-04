import {customerService} from "#server/services/Customer.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event) => {
    try{
        //----> Fetch all inactive customers.
        return customerService.getAllInactiveCustomers();
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }
});