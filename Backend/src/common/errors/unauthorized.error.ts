import { BaseError } from "./http.error";
import { HTTP_STATUS } from "../../constants/http-status.constants";

export class UnauthorizedError extends BaseError {
    readonly statusCode = HTTP_STATUS.UNAUTHORIZED;
    readonly isOperational = true;

    constructor(message = "Unauthorized"){
        super(message);
    }
}