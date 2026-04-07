import express from "express";
import dotenv from "dotenv"
import cookieParser from "cookie-parser";
import authRouter from "./routes/authRoute.js";
import profileRouter from "./routes/profileRoute.js";
import connectDb from "./config/db.js";
import listingRouter from "./routes/listingRoutes.js";
import bookingRouter from "./routes/BookingRoutes.js";
const app = express();
dotenv.config();
// const port = process.env.PORT;
const port = 9111;

// middelwares 
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// routes 
app.use('/api/auth' , authRouter);
app.use('/api/profile' , profileRouter);
app.use('/api/listing' , listingRouter);
app.use('/api/booking' , bookingRouter);

app.listen(port , ()=>{
    connectDb();
    console.log("Our sever is running on this port " , port);
})

