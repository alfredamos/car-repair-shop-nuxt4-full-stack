import {ticketService} from "#server/services/Ticket.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event) => {
    try {
        //----> Get the ticket id from event params.
        const id = getRouterParam(event, "id") as string;

        //----> Change the ticket status.
        return ticketService.changeTicketStatusById(id);

    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }
});