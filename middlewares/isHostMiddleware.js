import UserModel from "../models/user.js";

const isHost = async (req,res,next)=>{
    try {
        const user = await UserModel.findById(req.userId);

        if (!user) {
           return res.status(401).json({
            message:"user is not found"
           });
        }

        // check the login user is host or not 

        if (!user.isHost) {
            res.status(403).json({
                message:"only host user can access this route"
            });
        }

        req.user = user;

        next();
    } catch (error) {
        re.status(500).json({
            succses:false,
            message:"isHost middleware problem ",
            error:error.message
        })
    }
}

export default isHost;