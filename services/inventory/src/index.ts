import "dotenv/config";
import { HeadBucketCommand } from "@aws-sdk/client-s3";
import cors from "cors";
import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import multer from "multer";
import { BUCKET, s3 } from "./config/s3.js";
import apiRoutes from "./routes/api.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "inventory" });
});

app.get("/health/s3", async (req, res) => {
  const data = await s3.send(new HeadBucketCommand({ Bucket: BUCKET }));
  res.json({ s3: "ok", bucket: BUCKET, data: data });
});

app.use("/api/v1", apiRoutes);

interface AppError extends Error {
  $metadata?: { httpStatusCode?: number };
}

app.use((err: AppError, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof multer.MulterError) {
    res.status(400).json({
      message:
        err.code === "LIMIT_FILE_SIZE"
          ? "Image must be 5 MB or less"
          : err.message,
    });
    return;
  }

  console.error(err);
  res
    .status(err.$metadata?.httpStatusCode ?? 500)
    .json({ message: err.message });
});

const PORT = process.env.PORT || 5003;

app.listen(PORT, () => {
  console.log(`Inventory service is running on port ${PORT}`);
});
