import { BaseError } from "./http.error";
import { HTTP_STATUS } from "../../constants/http-status.constants";

export class ForbiddenError extends BaseError {
    readonly statusCode = HTTP_STATUS.FORBIDDEN;
    readonly isOperational =  true;

    constructor(message = "Forbidden"){
        super(message);
    }
}