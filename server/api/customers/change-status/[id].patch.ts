import {customerService} from "#server/services/Customer.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event) => {
    try{
        //----> Get the customer id from event params.
        const id = getRouterParam(event, "id") as string;

        //----> Change the customer status with the giving id.
        return customerService.changeCustomerStatusById(id);
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }
});