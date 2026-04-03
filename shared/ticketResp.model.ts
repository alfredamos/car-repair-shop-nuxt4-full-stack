import {Status} from "~/generated/prisma/enums";

export class TicketResp {
    id: string = "";
    title: string = "";
    notes: string = "";
    status: Status = Status.Open;
    createdAt: Date = new Date();
    techEmail: string = "";
    customerName: string = "";
    customerEmail: string = "";
    customerPhone: string = "";
}

