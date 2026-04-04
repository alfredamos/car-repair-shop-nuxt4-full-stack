import {ITicketService} from "#server/services/ITicket.service";
import {Status} from "~/generated/prisma/enums";
import {TicketUncheckedCreateInput, TicketUncheckedUpdateInput} from "~/generated/prisma/models";
import {prisma} from "#server/db/prisma.db";
import {TicketWithCustomer} from "#shared/ticketWithCustomer";
import {createError} from "#imports";
import {StatusCodes} from "http-status-codes";
import {TicketResp} from "#shared/ticketResp.model";

class TicketService implements ITicketService {
    async changeTicketStatusById(id: string): Promise<TicketResp> {
        //----> Get the ticket by id.
        const ticket = await this.getOneTicket(id);

        //----> Change the completed state.
        const completed = !ticket!.completed;

        //----> Update the ticket.
        const updatedTicket = await prisma.ticket.update({where: {id}, data: {completed}, include: {customer: true}});

        //----> Send back response.
        return this.fromTicketToTicketResp(updatedTicket)
    }

    async createTicket(request: TicketUncheckedCreateInput): Promise<TicketResp> {
        //----> Insert the new ticket and send back response.
        const ticket = await prisma.ticket.create({data: {...request}, include: {customer: true}});

        //----> Send back response.
        return this.fromTicketToTicketResp(ticket);
    }

    async deleteTicketById(id: string): Promise<TicketResp> {
        //----> Check for the existence of the ticket.
        await this.getOneTicket(id);

        //----> Delete the ticket.
        const deletedTicket = await prisma.ticket.delete({where: {id}, include: {customer: true}});

        //----> Send back response.
        return this.fromTicketToTicketResp(deletedTicket);
    }

    async editTicketById(id: string, request: TicketUncheckedUpdateInput): Promise<TicketResp> {
        //----> Check for the existence of the ticket.
        await this.getOneTicket(id);

        //----> Update the ticket.
        const updatedTicket = await prisma.ticket.update({where: {id}, data: {...request}, include: {customer: true}});

        //----> Send back response.
        return this.fromTicketToTicketResp(updatedTicket);
    }

    async getTicketById(id: string): Promise<TicketResp> {
        //----> Get the ticket by id.
        const ticket = await this.getOneTicket(id);

        //----> Send back response.
        return this.fromTicketToTicketResp(ticket);
    }

    async getAllTickets(): Promise<TicketResp[]> {
        //----> Fetch all tickets.
        const tickets = await prisma.ticket.findMany({include: {customer: true}});

        //----> Send back response.
        return tickets.map(this.fromTicketToTicketResp);
    }

    async getCompleteTickets(): Promise<TicketResp[]> {
        //----> Fetch all complete tickets.
        const tickets = await prisma.ticket.findMany({where: {completed: true}, include: {customer: true}});

        //----> Send back response.
        return tickets.map(this.fromTicketToTicketResp);
    }
    async getIncompleteTickets(): Promise<TicketResp[]> {
        //----> Fetch all incomplete tickets.
        const tickets = await prisma.ticket.findMany({where: {completed: false}, include: {customer: true}});

        //----> Send back response.
        return tickets.map(this.fromTicketToTicketResp);
    }

    async getTicketsByEmail(email: string): Promise<TicketResp[]> {
        //----> Fetch all tickets associated with the email.
        const tickets = await prisma.ticket.findMany({where: {tech: email}, include: {customer: true}});

        //----> Send back response.
        return tickets.map(this.fromTicketToTicketResp);
    }

    async getTicketsByCustomerId(customerId: string): Promise<TicketResp[]> {
        //----> Fetch all tickets associated with the customer.
        const tickets = await prisma.ticket.findMany({where: {customerId}, include: {customer: true}});

        //----> Send back response.
        return tickets.map(this.fromTicketToTicketResp);
    }

    async getTicketsByStatus(ticketStatus: string): Promise<TicketResp[]> {
        //----> Get the actual status.
        const status = ticketStatus as Status;

        //----> Fetch all tickets with the giving status.
        const tickets = await prisma.ticket.findMany({where: {status}, include: {customer: true}});

        //----> Send back response.
        return tickets.map(this.fromTicketToTicketResp);
    }

    private async getOneTicket(id: string){
        //----> Get the ticket by id.
        const ticket = await prisma.ticket.findUnique({where: {id}, include: {customer: true}});

        //----> Check for null ticket.
        if(!ticket) throw createError({status: StatusCodes.NOT_FOUND, message: "Ticket not found."});

        //----> Send back response.
        return ticket;
    }

    private fromTicketToTicketResp(ticket: TicketWithCustomer): TicketResp{
        return{
            id: ticket.id,
            title: ticket.notes,
            notes: ticket.notes,
            status: ticket.status,
            createdAt: ticket.createdAt,
            techEmail:ticket.tech,
            customerName: ticket.customer.name,
            customerEmail: ticket.customer.email,
            customerPhone: ticket.customer.phone,
        }
    }

}

export const ticketService = new TicketService();