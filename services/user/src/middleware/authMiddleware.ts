import type { NextFunction, Request, Response } from "express";
import type { JwtPayload } from "jsonwebtoken";
import jwt from 'jsonwebtoken';
import type { IUser } from "../models/User.js";

export interface AuthenticateRequest extends Request {
    user?: IUser | null
}


export const isAuth = async (
    req: AuthenticateRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer")){
            res.status(401).json({
                message: "Please Login - No auth header",
            });
            return;
        }

        const token = authHeader.split(" ")[1] as string; 

        const decodedValue = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;

        if (!decodedValue || !decodedValue.user) {
            res.status(401).json({
                message: "Invalid Token",
            });
            return;
        }

        req.user = decodedValue.user;
        next();

    } catch (error) {
        console.log("JWT Verification error:", error);
        res.status(401).json({
            message: "Please Login - HWT Error",
        });
}
};