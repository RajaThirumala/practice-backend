import type { Request, Response, NextFunction } from "express";
export const globalErrorHandler = (err: Error, request :Request, response: Response, _next: NextFunction): void =>{
   response.status(400).json({
     success: false,
     message: err.message
   });
}