import {supabase} from "../config/supabase.js";
import {v4 as uuidv4 } from "uuid";

export const sihnup = async (requestAnimationFrame,res)=>{
    const {name,email,password,role}= requestAnimationFrame.body;

    if (!name|| !email|| !password || !role)
        return res.status(400).json({message:"All fields required"});

    const {data,error } =awaitsupabase.from("user").insert([{
        id:uuidv4(),
        name,
        email,
        password,
        role
    }]);
    if (error) return res.status(400).json({error});
    res.status(201).json({message:"User created",data});
};