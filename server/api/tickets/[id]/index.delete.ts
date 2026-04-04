import {ticketService} from "#server/services/Ticket.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event) => {
    try {
        //----> Get the ticket id from event params.
        const id = getRouterParam(event, "id") as string;

        //----> Delete the ticket with the giving id.
        return ticketService.deleteTicketById(id);

    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }
});