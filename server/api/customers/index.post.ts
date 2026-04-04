import {HttpError} from "http-errors";
import {customerCreateSchema} from "#shared/customer.validation";
import {customerService} from "#server/services/Customer.service";

export default defineEventHandler(async (event) => {
    try{
        //----> Get the customer payload from event.
        const body = await readValidatedBody(event, customerCreateSchema.parse);

        //----> Insert the new customer in db.
        return customerService.createCustomer(body);
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }
});