import express from "express";
import {
  deleteUserAccount,
  deleteUserAccountAdmin,
  getAllUsers,
  updateProfilePhoto,
  updateUser,
  updateUserPassword,
} from "../controllers/user.controller.js";

import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";
import { uploadAvatar } from "../middlewares/multer.js"; // ✅ correct import

const router = express.Router();

//user auth
router.get("/user-auth", requireSignIn, (req, res) => {
  return res.status(200).send({ check: true });
});

//admin auth
router.get("/admin-auth", requireSignIn, isAdmin, (req, res) => {
  res.status(200).send({ check: true });
});

//update user details
router.post("/update/:id", requireSignIn, updateUser);

router.post(
  "/update-profile-photo/:id",
  requireSignIn,
  uploadAvatar,          // ✅ Multer middleware here
  updateProfilePhoto     // ✅ Controller now only updates DB
);

//update user password
router.post("/update-password/:id", requireSignIn, updateUserPassword);

//delete user account
router.delete("/delete/:id", requireSignIn, deleteUserAccount);

//get all users
router.get("/getAllUsers", requireSignIn, isAdmin, getAllUsers);

//admin delete user accounts
router.delete(
  "/delete-user/:id",
  requireSignIn,
  isAdmin,
  deleteUserAccountAdmin
);

export default router;
