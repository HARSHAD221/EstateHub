import jwt from "jsonwebtoken";
import { env } from "../config/env.config";
import { TokenPayload } from "../common/types/auth.types";

export const signAccessToken = (payload : TokenPayload) : string => {
    return jwt.sign(
        payload,
        env.JWT_ACCESS_SECRET,
        {expiresIn : "15m"}
    )
};

export const signRefreshToken = (payload : Pick<TokenPayload,"userId">) : string => {
    return jwt.sign(
        payload,
        env.JWT_REFRESH_SECRET,
        {expiresIn : "7d"}
    )
};

export const verifyAccessToken = (token : string) : TokenPayload => {
    return jwt.verify(
        token,
        env.JWT_ACCESS_SECRET,
    ) as TokenPayload;
};

export const verifyRefreshToken = (token : string) : {userId : string} => {
    return jwt.verify(
        token,
        env.JWT_REFRESH_SECRET,
    ) as {userId : string}
};