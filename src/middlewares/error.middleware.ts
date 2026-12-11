import { Request, Response, NextFunction } from "express";


export function genericErrorHandler(err: any, req: Request, res: Response, next: NextFunction) {

    res.status(501).json({
        success:false,
        message:"soemthing wrong"
    })
}