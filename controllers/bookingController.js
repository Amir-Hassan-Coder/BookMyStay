import bookingModel from "../models/Booking.js";

export const createBooking = async (req, res) => {
  try {
    const userId = req.userId;
    const { listingId, checkIn, checkOut } = req.body;

    const newBooking = new bookingModel({
      listingId,
      userId,
      checkIn,
      checkOut,
    });

    const savedBooking = await newBooking.save();

    res.status(201).json({
      succsess: true,
      message: "booking created succsessfully",
      data: savedBooking,
    });
  } catch (error) {
    res.status(500).json({
      message: "creating booking error",
      error: error.message,
    });
  }
};

export const getMyBooking = async (req, res) => {
  try {
    const userId = req.userId;

    const bookings = await bookingModel
      .find({ userId })
      .populate("listingId")
      .sort({ createdAt: -1 });

    if (!bookings) {
      return res.status(404).json({
        succsess: false,
        message: "there is no booking find",
      });
    }

    res.status(200).json({
      succsess: true,
      message: "all bookings =>:",
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      message: "creating booking error",
      error: error.message,
    });
  }
};

export const singleBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await bookingModel
      .findById(id)
      .populate("listingId userId");

    if (!bookings) {
      return res.status(404).json({
        succsess: false,
        message: "there is no booking find",
      });
    }

    if (booking.userId._id.toString() !== req.userId) {
      return res
        .status(403)
        .json({ message: "You are not authorized to view this booking" });
    }

    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({
      message: "creating booking error",
      error: error.message,
    });
  }
};

export const updateBookings = async (req, res) => {
  try {
    const { id } = req.params;
    const { checkIn, checkOut } = req.body;

    // Pehle check karein ke booking exist karti hai ya nahi
    let booking = await bookingModel.findById(id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Ownership Check
    if (booking.userId.toString() !== req.userId) {
      return res
        .status(403)
        .json({ message: "You can only update your own bookings" });
    }

    // Date validation agar user ne naye dates bheje hain
    if (checkIn && checkOut && new Date(checkIn) >= new Date(checkOut)) {
      return res
        .status(400)
        .json({ message: "Check-out must be after check-in" });
    }

    const updateBooking = await bookingModel.findByIdAndUpdate(
      id,
      { checkIn, checkOut },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      success: true,
      message: "Booking updated successfully",
      data: updateBooking,
    });
  } catch (error) {
    res.status(500).json({ message: "Update failed", error: error.message });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await bookingModel.findById(id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.userId.toString() !== req.userId) {
      return res.status(403).json({ message: "Unauthorized action" });
    }

    const deleteBooking = await bookingModel.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "booking delted succsesfully ",
      deleteBooking,
    });
  } catch (error) {
    res.status(500).json({ message: "Delete failed", error: error.message });
  }
};
