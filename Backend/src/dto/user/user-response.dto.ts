export interface UserResponseDTO {
    id : string;
    name : string;
    email : string;
    phone : string;
    status : "pending" | "active" | "blocked";
    role : "buyer" | "seller" | "admin";
    profile_verified : boolean;
};