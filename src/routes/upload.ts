import { PutObjectCommand } from "@aws-sdk/client-s3";
import { Router } from "express";
import multer from "multer";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { BUCKET, s3 } from "../config/s3.js";
import { isAuth, isSeller } from "../middlewares/isAuth.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => cb(null, file.mimetype.startsWith("image/")),
});

const router = Router();

router.post(
  "/upload",
  isAuth,
  isSeller,
  upload.single("image"),
  async (req, res) => {
    if (!req.file) {
      res.status(400).json({ message: "Please choose an image, max 5 MB" });
      return;
    }

    const ext = path.extname(req.file.originalname).toLowerCase();
    const key = `images/${randomUUID()}${ext}`;

    await s3.send(
      new PutObjectCommand({
        Bucket: BUCKET,
        Key: key,
        Body: req.file.buffer,
        ContentType: req.file.mimetype,
      }),
    );

    res.status(201).json({
      key,
      url: `https://${BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`,
    });
  },
);

export default router;
