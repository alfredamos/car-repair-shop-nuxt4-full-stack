import {ticketService} from "#server/services/Ticket.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event) => {
    try {
        //----> Get the technician email from event params.
        const email = getRouterParam(event, "email") as string;

        //----> Fetch tickets by technician email.
        return ticketService.getTicketsByEmail(email);

    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }
});