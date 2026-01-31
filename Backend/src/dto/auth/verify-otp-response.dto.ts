export interface VerifyOtpResDto {
    userId : string;
    status : "pending" | "active" | "blocked";
}