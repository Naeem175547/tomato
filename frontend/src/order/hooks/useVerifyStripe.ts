import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { utilsService } from "../../config.ts";
import { errorMessage } from "../../utils/errorMessage.ts";

export const useVerifyStripe = (sessionId: string | null) => {
  const [loading, setLoading] = useState(Boolean(sessionId));
  const [orderId, setOrderId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const started = useRef(false);

  useEffect(() => {
    if (started.current || !sessionId) return;
    started.current = true;

    axios
      .post<{ orderId: number }>(
        `${utilsService}/api/payment/stripe/verify`,
        { sessionId },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      )
      .then(({ data }) => setOrderId(data.orderId))
      .catch((err) =>
        setError(errorMessage(err, "Payment verification failed")),
      )
      .finally(() => setLoading(false));
  }, [sessionId]);

  return {
    loading,
    orderId,
    error: sessionId ? error : "Payment session not found",
  };
};
