import {ticketService} from "#server/services/Ticket.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event) => {
    try {
        //----> Get the ticket status from event params.
        const status = getRouterParam(event, "status") as string;

        //----> Fetch tickets by status.
        return ticketService.getTicketsByStatus(status);

    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }
});