import express from "express"
import isAuth from "../middlewares/authmiddleware.js";
import isHost from "../middlewares/isHostMiddleware.js";
import { createListing, deleteListing, getAllListings, getSingleListing, updateListing } from "../controllers/listingController.js";

const listingRouter = express.Router();

listingRouter.post('/create' , isAuth , isHost , createListing);
listingRouter.put('/update/:id' , isAuth , isHost , updateListing);
listingRouter.delete('/delete/:id' , isAuth , isHost , deleteListing);

listingRouter.get('/read' , getAllListings);
listingRouter.get('/read/:id' , getSingleListing);

export default listingRouter