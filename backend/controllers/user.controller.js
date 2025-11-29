import User from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import { uploadAvatar } from "../middlewares/multer.js";

// ----------------------------
// Update User Details
// ----------------------------
export const updateUser = async (req, res) => {
  if (req.user.id !== req.params.id) {
    return res.status(401).send({
      success: false,
      message: "You can only update your own account please login again!",
    });
  }

  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          username: req.body.username,
          email: req.body.email,
          address: req.body.address,
          phone: req.body.phone,
        },
      },
      { new: true }
    );

    const { password, ...rest } = updatedUser._doc;

    res.status(201).send({
      success: true,
      message: "User Details Updated Successfully",
      user: rest,
    });
  } catch (error) {
    if (error.code === 11000) {
      res.status(200).send({
        success: false,
        message: "Email already taken! Please login.",
      });
    } else {
      console.log(error);
      res.status(500).send({
        success: false,
        message: "Something went wrong while updating user details",
      });
    }
  }
};

// ----------------------------
// Update User Profile Photo (Multer)
// ----------------------------
export const updateProfilePhoto = async (req, res) => {
  if (req.user.id !== req.params.id) {
    return res.status(401).send({
      success: false,
      message: "You can only update your own account profile photo!",
    });
  }

  // Multer has already processed the file and put it in req.file
  if (!req.file) {
    return res.status(400).send({
      success: false,
      message: "No file uploaded",
    });
  }

  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { $set: { avatar: `/uploads/userAvatars/${req.file.filename}` } },
      { new: true }
    );

    const { password, ...rest } = updatedUser._doc;

    res.status(201).send({
      success: true,
      message: "Profile photo updated successfully",
      user: rest,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Something went wrong while updating profile photo",
    });
  }
};

// ----------------------------
// Update User Password
// ----------------------------
export const updateUserPassword = async (req, res) => {
  if (req.user.id !== req.params.id) {
    return res.status(401).send({
      success: false,
      message: "You can only update your own password!",
    });
  }

  try {
    const validUser = await User.findById(req.params.id);

    if (!validUser) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }

    const oldPassword = req.body.oldpassword;
    const newPassword = req.body.newpassword;

    const isValid = bcryptjs.compareSync(oldPassword, validUser.password);

    if (!isValid) {
      return res.status(400).send({
        success: false,
        message: "Invalid old password",
      });
    }

    const hashedPassword = bcryptjs.hashSync(newPassword, 10);
    await User.findByIdAndUpdate(req.params.id, { $set: { password: hashedPassword } });

    res.status(201).send({
      success: true,
      message: "Password updated successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Something went wrong while updating password",
    });
  }
};

// ----------------------------
// Delete User Account
// ----------------------------
export const deleteUserAccount = async (req, res) => {
  if (req.user.id !== req.params.id) {
    return res.status(401).send({
      success: false,
      message: "You can only delete your own account!",
    });
  }

  try {
    await User.findByIdAndDelete(req.params.id);
    res.clearCookie("access_token");
    res.status(200).send({
      success: true,
      message: "User account deleted successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Something went wrong while deleting account",
    });
  }
};

// ----------------------------
// Get All Users (Admin)
// ----------------------------
export const getAllUsers = async (req, res) => {
  try {
    const searchTerm = req.query.searchTerm || "";
    const users = await User.find({
      user_role: 0,
      $or: [
        { username: { $regex: searchTerm, $options: "i" } },
        { email: { $regex: searchTerm, $options: "i" } },
        { phone: { $regex: searchTerm, $options: "i" } },
      ],
    });

    if (!users.length) {
      return res.status(200).send({
        success: false,
        message: "No users found",
      });
    }

    res.status(200).send(users);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Something went wrong while fetching users",
    });
  }
};

// ----------------------------
// Delete User Account (Admin)
// ----------------------------
export const deleteUserAccountAdmin = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).send({
      success: true,
      message: "User account deleted successfully by admin",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Something went wrong while deleting user",
    });
  }
};
