import {Role} from "~/generated/prisma/enums";

export const emptyUserSession = {
    id: "",
    name: "",
    email: "",
    role: Role.User,
    accessToken: "",
    isAdmin: false,
    isLoggedIn: false,
};