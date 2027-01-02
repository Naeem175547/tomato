import axios from "axios";
import { useEffect, useState } from "react";
import { riderService } from "../../config.ts";
import type { Rider } from "../../types.ts";
import { errorMessage } from "../../utils/errorMessage.ts";

export const useRiderProfile = () => {
  const [rider, setRider] = useState<Rider | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get<Rider>(`${riderService}/api/rider/me`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then(({ data }) => setRider(data))
      .catch((err) => {
        if (axios.isAxiosError(err) && err.response?.status === 404) {
          return;
        }
        setError(errorMessage(err, "Could not load rider profile"));
      })
      .finally(() => setLoading(false));
  }, []);

  return { rider, setRider, loading, error };
};
