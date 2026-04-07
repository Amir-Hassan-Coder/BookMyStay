import mongoose from "mongoose";

const userProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: "UserModel",
    required: true,
    unique: true,
  },
  bio: {
    type: String,
    required: [true, '"Bio is required"'],
  },

  age:{
    type:String
  },

  skills:{
    type:String,
    required:[true , "plz provide your skill"],

  }
} , {timestamps:true});

const userProfile = mongoose.model("userProfile" , userProfileSchema);
export default userProfile;
