import multer from "multer";

const storage = multer.memoryStorage();

export const uploadFiles = multer({ storage });

export const uploadBookFiles = uploadFiles.fields([
  { name: "image", maxCount: 1 },
  { name: "pdf", maxCount: 1 }
]);
