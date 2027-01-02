import axios from "axios";
import { useState } from "react";
import { riderService } from "../../config.ts";
import { errorMessage } from "../../utils/errorMessage.ts";

type RiderOrderStatus = "picked_up" | "delivered";

interface UpdateRiderOrderStatusResponse {
  message: string;
  orderId: number;
  orderStatus: RiderOrderStatus;
}

export const useUpdateRiderOrderStatus = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const updateStatus = async (
    orderId: number,
    orderStatus: RiderOrderStatus,
  ) => {
    setLoading(true);
    setError("");

    try {
      const { data } = await axios.patch<UpdateRiderOrderStatusResponse>(
        `${riderService}/api/rider/orders/${orderId}/status`,
        { orderStatus },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );
      return data;
    } catch (err) {
      setError(errorMessage(err, "Could not update order"));
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { updateStatus, loading, error };
};
