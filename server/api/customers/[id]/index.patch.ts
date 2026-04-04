import {customerService} from "#server/services/Customer.service";
import {HttpError} from "http-errors";
import {customerEditSchema} from "#shared/customer.validation";

export default defineEventHandler(async (event) => {
    try{
        //----> Get the customer id from event params.
        const id = getRouterParam(event, "id") as string;

        //----> Get the customer payload from event.
        const body = await readValidatedBody(event, customerEditSchema.parse);

        //----> Edit the customer with the giving id.
        return customerService.editCustomerById(id, body);
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }
});