import axios from "axios";
import { useState } from "react";
import { utilsService } from "../../config.ts";
import { errorMessage } from "../../utils/errorMessage.ts";

export const usePayWithStripe = () => {
  const [stripePayingId, setStripePayingId] = useState<number | null>(null);
  const [stripeError, setStripeError] = useState("");

  const payWithStripe = async (orderId: number) => {
    setStripePayingId(orderId);
    setStripeError("");

    try {
      const { data } = await axios.post<{ url: string }>(
        `${utilsService}/api/payment/stripe/create`,
        { orderId },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );
      window.location.href = data.url;
    } catch (err) {
      setStripeError(errorMessage(err, "Could not start payment"));
      setStripePayingId(null);
    }
  };

  return { payWithStripe, stripePayingId, stripeError };
};
