import {Role} from "~/generated/prisma/enums";

export const emptyTokenJwt = {
    id: "",
    name: "",
    email: "",
    role: Role.User,
}