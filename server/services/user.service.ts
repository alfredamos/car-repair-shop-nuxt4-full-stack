import {IUserService} from "#server/services/IUser.service";
import {fromUserToUserDto, UserDto} from "~~/shared/userDto.model";
import {User} from "~/generated/prisma/client";
import {prisma} from "#server/db/prisma.db";
import {StatusCodes} from "http-status-codes";

class UserService implements IUserService {
    async deleteUserById(id: string): Promise<UserDto> {
        //----> Check for the existence of the user.
        await this.getOneUser(id);

        //----> Delete the user.
        const deletedUser = await prisma.user.delete({where: {id}});

        //----> Send back response.
        return fromUserToUserDto(deletedUser);
    }

    async getUserById(id: string): Promise<UserDto> {
        //----> Get the user by id.
        const user = await this.getOneUser(id);

        //----> Send back response.
        return fromUserToUserDto(user);
    }

    async getUserByEmail(email: string): Promise<UserDto> {
        //----> Get the user by email.
        const user = await prisma.user.findUnique({where: {email}});

        //----> If the user is not found, throw an error.
        if(!user) throw createError({statusCode: StatusCodes.NOT_FOUND, message: "User not found in db."});

        //----> Send back response.
        return fromUserToUserDto(user);
    }

    async getAllUsers(): Promise<UserDto[]> {
        //----> Fetch all users.
        const users = await prisma.user.findMany({});

        //----> Send back response.
        return users.map(fromUserToUserDto);
    }

    private async getOneUser(id: string): Promise<User> {
        //----> Get the user by id.
        const user = await prisma.user.findUnique({where: {id}});

        //----> If the user is not found, throw an error.
        if(!user) throw createError({statusCode: StatusCodes.NOT_FOUND, message: "User not found in db."});

        //----> Send back response.
        return user;
    }

}

export const userService = new UserService();