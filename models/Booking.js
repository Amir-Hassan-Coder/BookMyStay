import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    listingId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"listingModel"
    },

     userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"UserModel"
    },

    checkIn:{
        type:Date,

    },

    checkOut:{
        type:Date
    }
} , {timestamps:true});


const bookingModel = mongoose.model("bookingModel" , bookingSchema);

export default bookingModel