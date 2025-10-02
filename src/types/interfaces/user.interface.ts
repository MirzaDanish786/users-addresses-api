import { gender } from "../types/gender.type";
import { IAddress } from "./address.interface";

export interface IUser {
    id: number;
    name: string;
    email: string;
    gender: gender;
    salary: number;
    date_of_birth: string;
}
export interface IUserWithAddress{
    user: Partial<IUser>,
    address: Partial<IAddress> | null,
}