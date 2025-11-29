import express from "express";
import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";
import {
  braintreeTokenController,
  createPackage,
  deletePackage,
  getPackageData,
  getPackages,
  updatePackage,
} from "../controllers/package.controller.js";

import { uploadPackageImages } from "../middlewares/multer.js";

const router = express.Router();

// CREATE PACKAGE (with image upload)
router.post(
  "/create-package",
  requireSignIn,
  isAdmin,
  uploadPackageImages,
  createPackage
);

// UPDATE PACKAGE (with optional new images)
router.post(
  "/update-package/:id",
  requireSignIn,
  isAdmin,
  uploadPackageImages,
  updatePackage
);

// DELETE PACKAGE
router.delete("/delete-package/:id", requireSignIn, isAdmin, deletePackage);

// GET ALL PACKAGES
router.get("/get-packages", getPackages);

// GET SINGLE PACKAGE DATA
router.get("/get-package-data/:id", getPackageData);

// BRAINTREE TOKEN
router.get("/braintree/token", braintreeTokenController);

export default router;
