import {Status} from "~/generated/prisma/enums";

export class TicketResponse {
    id: string = "";
    title: string = "";
    notes: string = "";
    status: Status = Status.Open;
    createdAt: Date = new Date();
    techName: string = "";
    techEmail: string = "";
    techPhone: string = "";
    customerName: string = "";
    customerEmail: string = "";
    customerPhone: string = "";
}

