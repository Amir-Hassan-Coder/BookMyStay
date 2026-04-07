import mongoose  from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
       required:[true , "name are required"],
    },

      email:{
        type:String,
       required:[true , "email are required"],
        unique:true
    },

      password:{
        type:String,
        required:[true , "password are required"],
    },

    isHost:{
      type:Boolean,
      default:false
    }
} , {timestamps:true});

const UserModel = mongoose.model("UserModel" , userSchema);
export default UserModel;