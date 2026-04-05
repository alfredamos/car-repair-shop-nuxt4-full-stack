import {Customer} from "~/generated/prisma/client";
import {
    CustomerCreateInput,
    CustomerUncheckedCreateInput, CustomerUncheckedUpdateInput,
    CustomerUpdateInput
} from "~/generated/prisma/models/Customer";
import {Ticket} from "#shared/ticket.validation";
import {CustomerDto} from "#shared/customerDto.model";

export interface ICustomerService {
    changeCustomerStatusById(id: string): Promise<CustomerDto>;
    createCustomer(request: CustomerUncheckedCreateInput): Promise<CustomerDto>;
    deleteCustomerId(id: string): Promise<CustomerDto>;
    editCustomerById(id: string, request: CustomerUncheckedUpdateInput): Promise<CustomerDto>;
    getCustomerById(id: string): Promise<CustomerDto>;
    getAllCustomers(): Promise<CustomerDto[]>;
    getAllActiveCustomers(): Promise<CustomerDto[]>;
    getAllInactiveCustomers(): Promise<CustomerDto[]>;
    getCustomerByTicket(ticket: Ticket): Promise<CustomerDto>;
}