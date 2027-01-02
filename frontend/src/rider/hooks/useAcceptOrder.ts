import axios from "axios";
import { useState } from "react";
import { riderService } from "../../config.ts";
import { errorMessage } from "../../utils/errorMessage.ts";

interface AcceptOrderResponse {
  message: string;
  orderId: number;
  orderStatus: string;
}

export const useAcceptOrder = () => {
  const [acceptingId, setAcceptingId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const acceptOrder = async (orderId: number) => {
    setAcceptingId(orderId);
    setError("");

    try {
      const { data } = await axios.post<AcceptOrderResponse>(
        `${riderService}/api/rider/orders/${orderId}/accept`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );
      return data;
    } catch (err) {
      setError(errorMessage(err, "Could not accept order"));
      return null;
    } finally {
      setAcceptingId(null);
    }
  };

  return { acceptOrder, acceptingId, error };
};
