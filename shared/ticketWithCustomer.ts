import {Status} from "~/generated/prisma/enums";
import type {Customer} from "~/generated/prisma/client";

export class TicketWithCustomer {
    id: string = "";
    title: string = "";
    notes: string = "";
    status: Status = Status.Open;
    tech: string = "";
    createdAt: Date = new Date();
    customer!: Customer;

}