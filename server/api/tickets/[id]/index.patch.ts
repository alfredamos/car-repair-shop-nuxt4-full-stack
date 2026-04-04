import {ticketService} from "#server/services/Ticket.service";
import {HttpError} from "http-errors";
import {ticketEditSchema} from "#shared/ticket.validation";

export default defineEventHandler(async (event) => {
    try {
        //----> Get the ticket id from event params.
        const id = getRouterParam(event, "id") as string;

        //----> Get the ticket to edit payload from event body.
        const ticket = await readValidatedBody(event, ticketEditSchema.parse);

        //----> Edit the ticket with the giving id.
        return ticketService.editTicketById(id, ticket);

    }catch (error){
        const err = error as HttpError;
        throw sendError(event, createError({statusCode: err.status, message: err.message}));
    }
})