import type { NewUser } from "../../db/schema/users";
import * as userRepository from "./user.repository";

//? getAllUsers
export const getAllUsers = () => {
  return userRepository.findAll();
};

//? getSingleUser
export const getSingleUser = (id: number) => {
  return userRepository.findById(id);
};

//? createUser --> findByEmail use + create use
export const createUser = async (payload: NewUser) => {
  const existing = await userRepository.findByEmail(payload.email);
  if (existing) {
    return { ok: false as const, error: "Email already in use" };
  }
  const user = await userRepository.create(payload);
  return { ok: true as const, data: user };
};

//? update
export const updateUser = async (id:number,payload:Partial<NewUser>) =>{
  const existing = await userRepository.findById(id)
  if(!existing){
    return {ok:false as const , reasion:"NOT_FOUND"as const,error:"User not found"}
  }
  if(payload.email !== undefined){
    const emailOwner = await userRepository.findByEmail(payload.email)
    if(emailOwner){
      return {ok:false as const,reasion:"EMAIL_TAKEN" as const, error:"User already in use"}
    }
  }
  const result = await userRepository.update(id,payload)
  if(!result){
    return {ok:false as const , reasion:"NOT_FOUND" as const, error:"User not found"}
  }
  return {ok:true as const,data:result}
}

//? delete
export const deleteUser = async (id:number)=>{
  const existing = await userRepository.findById(id)
  if(!existing){
    return {ok:false as const,reasion:"NOT_FOUND" as const , error:"User not found"}
  }
  const result = await userRepository.remove(id)
  return {ok:true as const,data:result}
}