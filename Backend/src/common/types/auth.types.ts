import { userRole } from "../../constants/roles.constants";

export interface TokenPayload {
    userId : string;
    role : userRole;
}