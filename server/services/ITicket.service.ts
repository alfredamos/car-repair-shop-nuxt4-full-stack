import {
    TicketUncheckedCreateInput,
    TicketUncheckedUpdateInput
} from "~/generated/prisma/models/Ticket";
import {Ticket} from "~/generated/prisma/client";
import {TicketResponse} from "#shared/ticketResponse.model";
import {TicketResp} from "#shared/ticketResp.model";

export interface ITicketService {
    createTicket(request: TicketUncheckedCreateInput): Promise<TicketResp>;
    changeTicketStatusById(id: string): Promise<TicketResp>;
    deleteTicketById(id: string): Promise<TicketResp>;
    editTicketById(id: string, request: TicketUncheckedUpdateInput): Promise<TicketResp>;
    getTicketById(id: string): Promise<TicketResp>;
    getAllTickets(): Promise<TicketResp[]>;
    getCompleteTickets(): Promise<TicketResp[]>;
    getIncompleteTickets(): Promise<TicketResp[]>;
    getTicketsByEmail(email: string): Promise<TicketResp[]>;
    getTicketsByCustomerId(customerId: string): Promise<TicketResp[]>;
    getTicketsByStatus(status: string): Promise<TicketResp[]>;

}