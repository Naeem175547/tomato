import axios from "axios";
import { useState } from "react";
import { riderService } from "../../config.ts";
import type { Rider } from "../../types.ts";
import { errorMessage } from "../../utils/errorMessage.ts";

interface UpdateAvailabilityInput {
  isAvailable: boolean;
  latitude?: number;
  longitude?: number;
}

export const useUpdateAvailability = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const updateAvailability = async (input: UpdateAvailabilityInput) => {
    setLoading(true);
    setError("");

    try {
      const { data } = await axios.patch<Rider>(
        `${riderService}/api/rider/availability`,
        input,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );
      return data;
    } catch (err) {
      setError(errorMessage(err, "Could not change status"));
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { updateAvailability, loading, error };
};
