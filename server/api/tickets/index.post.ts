import {ticketService} from "#server/services/Ticket.service";
import {HttpError} from "http-errors";
import {ticketCreateSchema} from "#shared/ticket.validation";

export default defineEventHandler(async (event) => {
    try {
        //----> Get the ticket payload from event body.
        const ticket = await readValidatedBody(event, ticketCreateSchema.parse);

        //----> Insert the new ticket in db.
        return ticketService.createTicket(ticket);

    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }
})