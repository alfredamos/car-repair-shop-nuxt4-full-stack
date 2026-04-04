import {ticketService} from "#server/services/Ticket.service";
import {HttpError} from "http-errors";

export default defineEventHandler(async (event)=> {
    try {
        //----> Fetch all complete tickets with the giving id.
        return ticketService.getCompleteTickets();

    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }
})