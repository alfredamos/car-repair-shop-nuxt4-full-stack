import {HttpError} from "http-errors";
import {customerCreateSchema} from "#shared/customer.validation";
import {customerService} from "#server/services/Customer.service";
import {ticketSchema} from "#shared/ticket.validation";

export default defineEventHandler(async (event) => {
    try{
        //----> Get the ticket payload from event.
        const body = await readValidatedBody(event, ticketSchema.parse);

        //----> Fetch customer by ticket.
        return customerService.getCustomerByTicket(body);
    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }
});