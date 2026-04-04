import {customerService} from "#server/services/Customer.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event) => {
    try{
        //----> Get the customer id from event params.
        const id = getRouterParam(event, "id") as string;

        //----> Delete the customer with the giving id.
        return customerService.deleteCustomerId(id);
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }
});