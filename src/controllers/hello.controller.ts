import { Request,Response } from "express";



export const helloHandler = (req:Request,res:Response)=>{
    res.send("Hello World");
}