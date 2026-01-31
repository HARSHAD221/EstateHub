import { BaseError } from "./http.error";
import { HTTP_STATUS } from "../../constants/http-status.constants";

export class BadRequestError extends BaseError {
    readonly statusCode = HTTP_STATUS.BAD_REQUEST;
    readonly isOperational = true;

    constructor(message = "Bad request"){
        super(message);
    }
}