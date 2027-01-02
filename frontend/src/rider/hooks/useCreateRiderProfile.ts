import axios from "axios";
import { useState } from "react";
import { riderService } from "../../config.ts";
import type { Rider } from "../../types.ts";
import { errorMessage } from "../../utils/errorMessage.ts";

interface CreateRiderProfileInput {
  phone: string;
  aadharNumber: string;
  drivingLicenseNumber: string;
}

export const useCreateRiderProfile = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const createProfile = async (input: CreateRiderProfileInput) => {
    setLoading(true);
    setError("");

    try {
      const { data } = await axios.post<Rider>(
        `${riderService}/api/rider/profile`,
        input,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );
      return data;
    } catch (err) {
      setError(errorMessage(err, "Could not create profile"));
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { createProfile, loading, error };
};
