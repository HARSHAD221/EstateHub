import { BaseError } from "./http.error";
import { HTTP_STATUS } from "../../constants/http-status.constants";

export class NotfoundError extends BaseError {
    readonly statusCode = HTTP_STATUS.NOT_FOUND;
    readonly isOperational = true;

    constructor(message = "Resource not found"){
        super(message);
    }
}