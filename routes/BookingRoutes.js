import express from "express"
import isAuth from "../middlewares/authmiddleware.js";
import { createBooking, deleteBooking, getMyBooking, singleBooking, updateBookings } from "../controllers/bookingController.js";

const bookingRouter = express.Router();

bookingRouter.post("/create" , isAuth , createBooking);
bookingRouter.get("/read" , getMyBooking);
bookingRouter.get('/get/:id' , singleBooking);
bookingRouter.put('/update/:id' , isAuth , updateBookings);
bookingRouter.delete('/delete/:id' , isAuth , deleteBooking);

export default bookingRouter;