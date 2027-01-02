import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { riderService } from "../../config.ts";
import type { RiderOrder } from "../../types.ts";
import { errorMessage } from "../../utils/errorMessage.ts";

export const useCurrentRiderOrder = () => {
  const [order, setOrder] = useState<RiderOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(() => {
    return axios
      .get<RiderOrder>(`${riderService}/api/rider/orders/current`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then(({ data }) => setOrder(data))
      .catch((err) => {
        if (axios.isAxiosError(err) && err.response?.status === 404) {
          return;
        }
        setError(errorMessage(err, "Could not load current order"));
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { order, setOrder, reload, loading, error };
};
