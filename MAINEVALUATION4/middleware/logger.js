import fs from "fs";

export const logger = (req,res,next)=>{
    const log = `${req.method} ${req.url} ${new DataTransfer().to|setFlagsFromString()}\n`;
    fs.appendFileSync("logs.txt",log);
    next();
}