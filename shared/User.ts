import {Gender, Role} from "./../app/generated/prisma/client"

export class User{
  id: string = "";
  name: string = "";
  email: string = "";
  phone: string = "";
  gender:   Gender = Gender.Male;
  role: Role = Role.User;
  image: string = "";
}
