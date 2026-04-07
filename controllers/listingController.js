import UserModel from "../models/user.js";
import listingModel from "../models/Listing.js";

export const createListing = async (req, res) => {
  try {
    const { title, description, location, price, image } = req.body;

    // validation
    if (!title || !description || !location || !price) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const listing = await listingModel.create({
      title,
      description,
      location,
      price,
      image,
      hostId: req.userId, // login user id
    });

    res.status(201).json({
      success: true,
      message: "Listing created",
      data: listing,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllListings = async (req, res) => {
  try {
    const { location } = req.query;

    let filter = {};

    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    const listings = await listingModel
      .find(filter)
      .populate("hostId", "name email");

    if (listings.length === 0) {
      return res.status(404).json({
        success: false,
        message: "there is no listing avaliable",
      });
    }
    res.status(200).json({
      success: true,
      count: listings.length,
      data: listings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSingleListing = async (req, res) => {
  try {
    const { id } = req.params;
    const listing = await listingModel.findById(id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "not found listing",
      });
    }

    res.json({
      success: true,
      data: listing,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateListing = async (req, res) => {
  try {
    const { id } = req.params;

    const listing = await listingModel.findById(id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "not found listing",
      });
    }

    if (listing.hostId.toString() !== req.userId) {
      return res.status(403).json({
        message:
          "Not authorized you cant chance this because your are not a host",
      });
    }

    // actual updating

    const updated = await listingModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Listing updated",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteListing = async (req, res) => {
  try {
    const { id } = req.params;

    const listing = await listingModel.findById(id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "not found listing",
      });
    }

    if (listing.hostId.toString() !== req.userId) {
      return res.status(403).json({
        message:
          "Not authorized you cant chance this because your are not a host",
      });
    }

    const deleted = await listingModel.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "user delted succses fully",
      delUser: deleted,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
