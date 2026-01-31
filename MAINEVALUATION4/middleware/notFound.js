export const notFound=(req,res)=>{
    res.status(404).json({message:"This Requst is Not Found"});
};