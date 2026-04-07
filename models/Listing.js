import mongoose  from "mongoose";

const listingSchema = new mongoose.Schema({
    title:{
       type:String,
       required:[true , "title is required"]
    },

    description:{
        type:String,
        required:[true , "description is required"]
    },

      location:{
        type:String,
        required:[true , "location is required"]
    },

    price:{
        type:Number,
        required:[true , "price is required"]
    },

      image:{
        type:String,
       
    },

    hostId: {
        type:mongoose.Schema.Types.ObjectId,
        ref:"UserModel"
    },
 
    bookDates:[{
        start:Date,
        end:Date
    }]
} , {timestamps:true});

const listingModel = mongoose.model("listingModel" , listingSchema);
export default listingModel