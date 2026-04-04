import {ticketService} from "#server/services/Ticket.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event)=> {
    try {
        //----> Fetch all incomplete tickets with the giving id.
        return ticketService.getIncompleteTickets();

    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }
})