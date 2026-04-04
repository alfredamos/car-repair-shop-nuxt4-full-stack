import {ticketService} from "#server/services/Ticket.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event) => {
    try {
        //----> Get the ticket id from event params.
        const customerId = getRouterParam(event, "customerId") as string;

        //----> Fetch tickets by customer id.
        return ticketService.getTicketsByCustomerId(customerId);

    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }
});