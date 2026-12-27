import type { Request, Response } from "express"
import * as userServices from "./user.services"


//* createUser
export const createUser = async (req:Request,res:Response) =>{
    const result = await userServices.createUser(req.body)

    if(!result.ok){
        res.status(409).json({
            success:false,message:result.error
        })
        return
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
        // bug create
    }
    
    res.status(200).json({
        success:true,
        message:"User Retrived successfully",
        data:user
    })
}

//* update
export const updateUser = async (req:Request,res:Response) =>{
    const id = Number(req.params.id)
    const result = await userServices.updateUser(id,req.body);
    if(!result.ok){
        const statusCode = result.reasion === "NOT_FOUND" ? 404 : 409
        res.status(statusCode).json({
            success:false,
            message:result.error
        })
        return
    }
    res.status(200).json({
        success:true,
        message:"User update successfully",
        data:result.data
    })
}

//* delete
export const deleteUser = async (req:Request,res:Response) =>{
    const id = Number(req.params.id)
    const result = await userServices.deleteUser(id)
    if(!result.ok){
        res.status(404).json({
            success:false,
            message:result.error
        })
        return
    }
    res.status(200).json({
        success:true,
        message:"User deleted successfully",
        data:result.data
    })
}