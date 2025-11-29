import Package from "../models/package.model.js";
import braintree from "braintree";
import dotenv from "dotenv";
import Booking from "../models/booking.model.js";
dotenv.config();

// BRAINTREE GATEWAY
var gateway = new braintree.BraintreeGateway({
  environment: braintree.Environment.Sandbox,
  merchantId: process.env.BRAINTREE_MERCHANT_ID,
  publicKey: process.env.BRAINTREE_PUBLIC_KEY,
  privateKey: process.env.BRAINTREE_PRIVATE_KEY,
});

// ===========================================
// CREATE PACKAGE
// ===========================================
export const createPackage = async (req, res) => {
  try {
    // MULTER IMAGES
    const uploadedImages = req.files?.map((file) => file.filename) || [];

    const {
      packageName,
      packageDescription,
      packageDestination,
      packageDays,
      packageNights,
      packageAccommodation,
      packageTransportation,
      packageMeals,
      packageActivities,
      packagePrice,
      packageDiscountPrice,
      packageOffer,
    } = req.body;

    // VALIDATIONS
    if (
      !packageName ||
      !packageDescription ||
      !packageDestination ||
      !packageAccommodation ||
      !packageTransportation ||
      !packageMeals ||
      !packageActivities ||
      !packageOffer
    ) {
      return res.status(400).send({
        success: false,
        message: "All fields are required!",
      });
    }

    if (packagePrice < packageDiscountPrice) {
      return res.status(400).send({
        success: false,
        message: "Regular price should be greater than discount price!",
      });
    }

    if (packagePrice <= 0 || packageDiscountPrice < 0) {
      return res.status(400).send({
        success: false,
        message: "Price should be valid!",
      });
    }

    if (packageDays <= 0 || packageNights <= 0) {
      return res.status(400).send({
        success: false,
        message: "Provide valid days & nights!",
      });
    }

    // CREATE PACKAGE
    const newPackage = await Package.create({
      ...req.body,
      packageImages: uploadedImages, // STORE images
    });

    return res.status(201).send({
      success: true,
      message: "Package created successfully",
      package: newPackage,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error creating package",
      error,
    });
  }
};

// ===========================================
// GET ALL PACKAGES
// ===========================================
export const getPackages = async (req, res) => {
  try {
    const searchTerm = req.query.searchTerm || "";
    const limit = parseInt(req.query.limit) || 9;
    const startIndex = parseInt(req.query.startIndex) || 0;

    let offer = req.query.offer;
    if (offer === undefined || offer === "false") {
      offer = { $in: [false, true] };
    }

    const sort = req.query.sort || "createdAt";
    const order = req.query.order || "desc";

    const packages = await Package.find({
      $or: [
        { packageName: { $regex: searchTerm, $options: "i" } },
        { packageDestination: { $regex: searchTerm, $options: "i" } },
      ],
      packageOffer: offer,
    })
      .sort({ [sort]: order })
      .limit(limit)
      .skip(startIndex);

    return res.status(200).send({
      success: true,
      packages,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error fetching packages",
      error,
    });
  }
};



// ===========================================
// GET SINGLE PACKAGE DATA
// ===========================================
export const getPackageData = async (req, res) => {
  try {
    const packageData = await Package.findById(req.params.id);

    if (!packageData) {
      return res.status(404).send({
        success: false,
        message: "Package not found!",
      });
    }

    // Send filenames only; frontend will prepend URL
    const packageResponse = {
      ...packageData.toObject(),
      packageImages: packageData.packageImages || [], // keep filenames
    };

    return res.status(200).send({
      success: true,
      packageData: packageResponse,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error fetching package",
      error,
    });
  }
};

// ===========================================
// UPDATE PACKAGE
// ===========================================
export const updatePackage = async (req, res) => {
  try {
    const findPackage = await Package.findById(req.params.id);

    if (!findPackage) {
      return res.status(404).send({
        success: false,
        message: "Package not found!",
      });
    }

    // 1️⃣ Existing images to keep (sent from frontend)
    let keepImages = [];
    if (req.body.existingImages) {
      keepImages = Array.isArray(req.body.existingImages)
        ? req.body.existingImages
        : [req.body.existingImages];
    }

    // 2️⃣ New uploaded images
    const newImages = req.files?.map((file) => file.filename) || [];

    // 3️⃣ Combine kept existing images + new uploaded images
    const updatedImages = [...keepImages, ...newImages];

    const updatedPackage = await Package.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        packageImages: updatedImages,
      },
      { new: true }
    );

    return res.status(200).send({
      success: true,
      message: "Package updated successfully!",
      updatedPackage,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error updating package",
      error,
    });
  }
};


// ===========================================
// DELETE PACKAGE
// ===========================================
export const deletePackage = async (req, res) => {
  try {
    await Package.findByIdAndDelete(req.params.id);

    return res.status(200).send({
      success: true,
      message: "Package Deleted!",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error deleting package",
      error,
    });
  }
};

// ===========================================
// BRAINTREE TOKEN
// ===========================================
export const braintreeTokenController = async (req, res) => {
  try {
    gateway.clientToken.generate({}, function (err, response) {
      if (err) return res.status(500).send(err);
      res.send(response);
    });
  } catch (error) {
    console.log(error);
  }
};
