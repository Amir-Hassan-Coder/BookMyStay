import mongoose from "mongoose";

const connectDb = async ()=>{
    try {
        const connect = await mongoose.connect(process.env.DB_URL);
        console.log("database connected succsesfully ✔️ 😉");
        
    } catch (error) {
        console.log("database connection error " , error);
        
    }
}

export default connectDb;