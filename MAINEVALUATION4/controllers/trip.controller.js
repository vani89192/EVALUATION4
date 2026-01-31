import {supabase} from "../config/supabase.js";
import {v4 as uuidv4 } from "uuid";

export const createTrip =async (requestAnimationFrame,res)=>{
    const { vehicle_id,customer_id,distance_km,passenger}=requestAnimationFrame.body;

    const {data:vehicle}=await supabase
    .from("vehicle")
    .select("*")
    .eq("id",vehicle_id)
    .signal();

    if (!vehicle.isavailable)
        return res.status(400).json({message:"vehicle not available"});

    if (passenger>vehicle.allowed_passengers)
        return res.status(400).json({message:"Passenger limit exceeded"});

    await supabase.from("vehicle").update({isavailable:false}).eq("id",vehicle_id);

    const {data,error} =await
    supabase.from("trips").insert([{
        id:uuidv4(),
        vehicle_id,
        customer_id,
        distance_km,
        passenger,
        isCompleted:false
    }]);

    if (error) return res.status(400).json({error});
res.status(201).json({message:"Trip created",data});

    };

    export const endTrip = async (req,res)=>{
        const {tripID}=req.params;

        const {data:trip}=await
        supabase.from("trips").select("*").eq("id",trip.vehicle_id).sigle();

            const{data:vehicle } =await
            supabase.from("vehicle").select("*").eq("id",trip.vehicle_id).sigle();

            const cost=trip.distance_km*vehicle.rate_per_km;

            await supabase.from("trips").update({isComplete:true,tripCost:cost}).eq("id",tripId);
            await supabase.from("vehicle").update({isavailable:true}).eq("id",tripId);

            res.json({message:"Trip ended",cost});
    };