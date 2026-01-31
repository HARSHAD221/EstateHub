import { BaseError } from "./http.error";
import { HTTP_STATUS } from "../../constants/http-status.constants";

export class InternalServerError extends BaseError {
    readonly statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR;
    readonly isOperational = false;

    constructor(message = "Internal server error"){
        super(message);
    }
}