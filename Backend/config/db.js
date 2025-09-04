import mongoose from "mongoose";
import {env} from "./envConstants.js";

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(env.MONGO_URI,{
            dbName: "MarketPlace",
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
    
}    



