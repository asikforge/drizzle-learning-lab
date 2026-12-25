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

//! ---> remove,update and getSingleUser baki ase ✅
