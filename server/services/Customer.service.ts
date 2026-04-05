import {ICustomerService} from "#server/services/ICustomer.service";
import {Customer} from "~/generated/prisma/client";
import { CustomerUncheckedCreateInput, CustomerUncheckedUpdateInput } from "~/generated/prisma/models";
import { Ticket } from "~~/shared/ticket.validation";
import {prisma} from "#server/db/prisma.db";
import {CustomerDto} from "#shared/customerDto.model";
import {createError} from "#imports";
import {StatusCodes} from "http-status-codes";

class CustomerService implements ICustomerService {
    async changeCustomerStatusById(id: string): Promise<CustomerDto> {
        //----> Get the customer by id.
        const customer = await this.getOneCustomer(id);

        //----> Change customer status.
        const active = !customer.active;

        //----> Update the customer.
        const updatedCustomer = await prisma.customer.update({where: {id}, data: {active}});

        //----> Send back response.
        return this.fromCustomerToCustomerDto(updatedCustomer);
    }

    async createCustomer(request: CustomerUncheckedCreateInput): Promise<CustomerDto> {
        //----> Insert the new customer in the db.
        const customer = await prisma.customer.create({data: request});

        //----> Send back response.
        return this.fromCustomerToCustomerDto(customer);
    }

    async deleteCustomerId(id: string): Promise<CustomerDto> {
        //----> Check for the existence of the customer.
        await this.getOneCustomer(id);

        //----> Delete the customer.
        const deletedCustomer = await prisma.customer.delete({where: {id}});

        //----> Send back response.
        return this.fromCustomerToCustomerDto(deletedCustomer);
    }

    async editCustomerById(id: string, request: CustomerUncheckedUpdateInput): Promise<CustomerDto> {
        //----> Check for the existence of the customer.
        await this.getOneCustomer(id);

        //----> Update the customer.
        const updatedCustomer = await prisma.customer.update({where: {id}, data: request});

        //----> Send back response.
        return this.fromCustomerToCustomerDto(updatedCustomer);
    }

    async getCustomerById(id: string): Promise<CustomerDto> {
        //----> Fetch the customer by id.
        const customer = await this.getOneCustomer(id);

        //----> Send back response.
        return this.fromCustomerToCustomerDto(customer);
    }

    async getAllCustomers(): Promise<CustomerDto[]> {
        //----> Fetch all customers.
        const customers = await prisma.customer.findMany({});

        //----> Send back response.
        return customers.map(this.fromCustomerToCustomerDto);
    }

    async getAllActiveCustomers(): Promise<CustomerDto[]> {
        //----> Fetch all customers.
        const customers = await prisma.customer.findMany({where: {active: true}});

        //----> Send back response.
        return customers.map(this.fromCustomerToCustomerDto);
    }

    async getAllInactiveCustomers(): Promise<CustomerDto[]> {
        //----> Fetch all customers.
        const customers = await prisma.customer.findMany({where: {active: false}});

        //----> Send back response.
        return customers.map(this.fromCustomerToCustomerDto);
    }

    async getCustomerByTicket(ticket: Ticket): Promise<CustomerDto> {
        //----> Fetch the customer by ticket.
        const customer = await this.getOneCustomer(ticket.customerId);

        //----> Send back response.
        return this.fromCustomerToCustomerDto(customer);
    }

    private async getOneCustomer(id: string): Promise<Customer> {
        //----> Get the customer by id.
        const customer = await prisma.customer.findUnique({where: {id}});

        //----> Check for null customer.
        if(!customer) throw createError({status: StatusCodes.NOT_FOUND, message: "Customer not found."});

        //----> Send back response.
        return customer;
    }

    private fromCustomerToCustomerDto(customer: Customer): CustomerDto {
        return {
            id: customer.id,
            address: customer.address,
            name: customer.name,
            email: customer.email,
            phone: customer.phone,
            gender: customer.gender,
            image: customer.image,
            active: customer.active,
            dateOfBirth: customer.dateOfBirth,
            notes: customer.notes as string,
        }
    }

}

export const customerService = new CustomerService();