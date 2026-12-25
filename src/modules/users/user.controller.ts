import type { Request, Response } from "express"
import * as userServices from "./user.services"


//* createUser
export const createUser = async (req:Request,res:Response) =>{
    const result = await userServices.createUser(req.body)

    if(!result.ok){
        res.status(409).json({
            success:false,message:result.error
        })
    }

    res.status(201).json({
        success:true,
        message:"User created successfully",
        data:result.data
    })

}

//* getAllUsers
export const getAllUsers = async (_req:Request,res:Response)=>{
    const result = await userServices.getAllUsers()
    if(result){
        res.status(200).json({
            success:true,
            message:"Users Retrived successfully",
            data:result
        })
    }
}

//* getSingleUser
export const getSingleUser = async  (req:Request,res:Response) =>{
    const id = Number(req.params.id)
    const user = await userServices.getSingleUser(id)
    if(!user){
        res.status(404).json({
            success:false,
            message:"User not found" 
        })
        return
    }
    
    res.status(200).json({
        success:true,
        message:"User Retrived successfully",
        data:user
    })
}