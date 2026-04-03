import {Role} from "~/generated/prisma/enums";
import {SignupUser} from "#shared/auth.validation";
import {UserCreateInput} from "~/generated/prisma/models/User";

export function fromSignupUserToUser(signupUser: SignupUser):UserCreateInput{
    return{
        name: signupUser.name,
        email: signupUser.email,
        phone: signupUser.phone,
        password: signupUser.password,
        role: Role.User,
        gender: signupUser.gender,
        image: signupUser.image,
    }
}
