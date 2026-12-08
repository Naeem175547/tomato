import "dotenv/config";
import { HeadBucketCommand } from "@aws-sdk/client-s3";
import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import multer from "multer";
import { BUCKET, s3 } from "./config/s3.js";
import uploadRoutes from "./routes/upload.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "inventory" });
});

app.get("/health/s3", async (_req, res) => {
  try {
    await s3.send(new HeadBucketCommand({ Bucket: BUCKET }));
    res.json({ s3: "ok", bucket: BUCKET });
  } catch (err) {
    res.status(500).json({ s3: "error", message: (err as Error).name });
  }
});

app.use("/api", uploadRoutes);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof multer.MulterError) {
    res.status(400).json({
      message:
        err.code === "LIMIT_FILE_SIZE" ? "Image must be 5 MB or less" : err.message,
    });
    return;
  }

  console.error(err);
  res.status(500).json({ message: "Upload failed" });
});

const PORT = process.env.PORT || 5003;

app.listen(PORT, () => {
  console.log(`Inventory service is running on port ${PORT}`);
});
