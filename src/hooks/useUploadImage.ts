import axios from "axios";
import { useState } from "react";
import { inventoryService } from "../config.ts";

export const useUploadImage = () => {
  const [uploading, setUploading] = useState(false);

  const uploadImage = async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);

      const { data } = await axios.post<{ key: string; url: string }>(
        `${inventoryService}/api/v1/upload`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      return data.url;
    } finally {
      setUploading(false);
    }
  };

  return { uploadImage, uploading };
};
