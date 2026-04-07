import UserModel from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"

// register user 
export const registerController = async (req,res)=>{
    try {
        const {name , email , password} = req.body;
        // validation 
        if (!name || !email || !password) {
            return res.json({
                succses:false,
                message:"both fileds are required",

            });
        }

        // check user already exits or not 
        const exitsUser = await UserModel.findOne({email});
        if (exitsUser) {
             return res.json({
                succses:false,
                message:"this is email is already exits try from another email",

            });
        }

        const hashedPass = await bcrypt.hash(password , 10);
        
        const user = await UserModel.create({name , email , password:hashedPass});

        res.status(201).json({
            succses:true,
            message:"user created succsesfully ",
            user
        })
    } catch (error) {
        res.status(500).send('Server Error');
    }
}

export const loginController = async (req,res)=>{
    try {
        const {email , password} = req.body;
          // validation 
        if (!email || !password) {
            return res.json({
                succses:false,
                message:"both fileds are required",

            });
        }
        
        // check user register or not 
        const user = await UserModel.findOne({email});
        if (!user) {
             return res.json({
                succses:false,
                message:"plz register first than login",

            });
        }

        const isMatch = await bcrypt.compare(password , user.password);
        if (!isMatch) {
            return res.json({
                succses:false,
                message:"password is not match plz provide a correct password"
            });
        }

        const token =  jwt.sign({id:user._id} , process.env.SE_KEY ,  { expiresIn:"1d"});
 
        res.cookie("token" , token ,{
        httpOnly: true
        }).status(200).json({
            succses:true,
            message:"user login succsesfully ",
            loginUser:user,
            token
        });
      
    } catch (error) {
          res.status(500).send('Server Error' , error);
          console.log("this is the error " , error.message);
          
    }
}