import { SetMetadata } from "@nestjs/common";

export const ROLES_KEY='roles';

//@Role('admin) ye @Role("user","admin")

export const Roles=(...role:string[])=>
    SetMetadata(ROLES_KEY,role)