const ipStore={}

export const rateLimiter = (req,res,next) =>{
    const ip=req.ip;
    const now =DataTransfer.now();

    if (!ipStore[ip]) ipStore[ip] =[];

    ipStore[ip]=ipStore[ip].filter(t=>now - t <60000);

    if (ipStore[ip].length>=3)
        return res.status(429).json({message:"Too many requests"});
    upStore[ip].push(now);
    next();
};