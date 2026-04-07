import { trusted } from "mongoose";
import userProfile from "../models/profile.js";

export const createProfile = async (req, res) => {
  try {
    const { bio, skills } = req.body;

    if (!bio || !skills) {
      return res.json({
        succses: false,
        message: "bio and skills are required",
      });
    }

    //  check: user ki profile already exist hai ya nahi

    const existingProfile = await userProfile.findOne({
      user: req.userId,
    });

    if (existingProfile) {
      return res.status(400).json({
        message: "Profile already exists",
      });
    }

    // create profile

    const profile = await userProfile.create({
      user: req.userId,
      bio,
      skills,
    });

    res.json({
      message: "user profile created successfully",
      profile,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// get a user profile

export const getProfile = async (req, res) => {
  try {
    const profile = await userProfile
      .findOne({
        user: req.userId,
      })
      .populate("user", "name email");

    if (!profile) {
      return res.status(404).json({
        succses: false,
        message: "profile is not found",
      });
    }

    res.status(200).json({
      succses: true,
      data: profile,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// update profile

export const updateProfile = async (req, res) => {
  try {
    const { bio, skills } = req.body;

    const profile = await userProfile.findOneAndUpdate(
      { user: req.userId },
      { bio, skills },
      { new: true, runvalidators: true },
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: profile,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};


export const deleteProfile = async (req,res)=>{
    try {
        const profile = await userProfile.findOneAndDelete({
            user: req.userId
        })

        if (!profile) {
            return res.status(404).json({
                success:false,
                message:"user is not found"
            });
        }

        res.status(200).json({
            success:true,
            message:"profile deleted succsesfully ",
            deleteProfile:profile
        })
    } catch (error) {
         res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
    }
}