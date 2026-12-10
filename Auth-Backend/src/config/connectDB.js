import mongoose from "mongoose";
import config from "./config.js";

const createCon =async ()=>{
    try {
        const response=await mongoose.connect(config.MONGO_URI);
        console.log(`MongoDB Connected sucessfuly ENJOY....!`)
    } catch (error) {
        console.log(`MongoDB not connected ${error}`)
    }
}

export default createCon;