import { BaseError } from "./http.error";
import { HTTP_STATUS } from "../../constants/http-status.constants";

export class ConflictError extends BaseError {
    readonly statusCode =  HTTP_STATUS.CONFLICT;
    readonly isOperational = true;

    constructor(message = "Conflict"){
        super(message);
    }
}