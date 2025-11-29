import multer from "multer";
import path from "path";
import fs from "fs";

// ----------------------------
// 📌 Ensure upload directories exist
// ----------------------------
const ensureFolder = (folder) => {
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true });
  }
};

// Folders
ensureFolder("uploads/userAvatars");
ensureFolder("uploads/packageImages");

// ----------------------------
// 📌 Storage Engine Generator
// ----------------------------
const createStorage = (folder) =>
  multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, folder);
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      cb(null, Date.now() + "-" + Math.round(Math.random() * 1e9) + ext);
    },
  });

// ----------------------------
// 📌 File Filter
// ----------------------------
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];
  if (allowedTypes.includes(file.mimetype)) cb(null, true);
  else cb(new Error("Only JPG, PNG images allowed"), false);
};

// ----------------------------
// 📌 User Avatar Upload
// ----------------------------
export const uploadAvatar = multer({
  storage: createStorage("uploads/userAvatars"),
  fileFilter,
}).single("avatar"); // The field name should be 'avatar'

// ----------------------------
// 📌 Package Images Upload
// ----------------------------
export const uploadPackageImages = multer({
  storage: createStorage("uploads/packageImages"),
  fileFilter,
}).array("packageImages", 10); // max 10 images, field name 'packageImages'
