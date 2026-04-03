import {JwtPayload} from "#shared/jwtPayload.model";
import {Role} from "~/generated/prisma/enums";

export const emptyJwtPayload : JwtPayload = {
    id: "",
    name: "",
    email: "",
    expiration: 0,
    role: Role.User,
    issueAt: 0,
};