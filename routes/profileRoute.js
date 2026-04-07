import express from "express"
import { createProfile, getProfile, updateProfile ,  deleteProfile } from "../controllers/profileController.js";
import isAuth from "../middlewares/authmiddleware.js";

const profileRouter = express.Router();

profileRouter.post('/create' , isAuth , createProfile);
profileRouter.get('/get' , isAuth , getProfile);

profileRouter.put('/update' , isAuth , updateProfile)
profileRouter.delete('/delete' , isAuth , deleteProfile)

export default profileRouter;