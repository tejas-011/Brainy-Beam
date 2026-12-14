import { Router } from "express";
import { v2 as cloudinary } from "cloudinary";
import requireStaff from "../middleware/requireStaff.js";

const router = Router();
router.use(requireStaff);

router.post("/signature", (req, res) => {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return res.status(503).json({ message: "Image uploads are not configured on this server." });
  }
  const timestamp = Math.floor(Date.now() / 1000);
  const folder = "three-whisk/products";
  const signature = cloudinary.utils.api_sign_request({ folder, timestamp }, CLOUDINARY_API_SECRET);
  return res.json({ cloudName: CLOUDINARY_CLOUD_NAME, apiKey: CLOUDINARY_API_KEY, timestamp, folder, signature });
});

export default router;
