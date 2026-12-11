import { NextFunction,Request,Response } from "express"
import { AnyZodObject } from "zod/v3"

export const  validateRrequestBody = (schema:AnyZodObject)=>{
    // zod geneartes middle ware for us which we can use them before controler 
   return async(req :Request,res:Response,next:NextFunction) =>{
    try{
       await schema.parseAsync(req.body);
       console.log("valid");
       next();

    }catch(error){
        // res = function(res){ res.setstatus(400) ;return res; }
       return res.status(400).json({
         error:error,
         success:false
       }); 
    }
   }
}