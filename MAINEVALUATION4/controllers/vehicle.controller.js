import {supabase} from "../config/supabase.js";
import {v4 as uuidv4} from "uuid";

export const createVehicle = async (req,res) => {
    const { name,registration_number,allowed_passengers,rate_per_km,owner_id} = req.body;

    const {data,error}=awaitsupabase.from("vehicle").insert([{
        id:uuidv4(),
        name,
        registration_number,
        allowed_passengers,
        rate_per_km,
        owner_id,
        isavailable:true
    }]);

if (error) return res.status(400).json({error});
res.status(201).json({message:"Vehicle added",data})
};

export const getVehicles = async (req,res)=>{
    const {data,error} = await
    supabase.from("vehicle").select(400).json({error});
    res.json(data);
};

export const assignDriver = async (req,res)=> {
    const {vehicleId} = req.params;
    const {driver_Id} = req.body;

    const {data,error} = await supabase
    .from("vehicles")
    .update({driver_Id})
    .eq("id",vehicleId);

    if (error) return res.status(400).json({error});
    res.json({message:"Driver assidned"});
};