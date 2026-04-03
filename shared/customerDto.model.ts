import {Gender} from "@prisma/client";

export class CustomerDto {
    id: string = "";
    address: string = "";
    name: string = "";
    email: string = "";
    phone: string = "";
    gender: Gender = Gender.Male;
    image: string = "";
    active: boolean = true;
    dateOfBirth!: Date;
    notes: string = "";
}