import { useApolloClient } from "@apollo/client/react";
import axios from "axios";
import { useState } from "react";
import { utilsService } from "../../config.ts";
import { MY_ORDERS } from "../../graphql/order/queries.ts";
import type {
  CreatePaymentResponse,
  RazorpayCheckout,
  RazorpayResponse,
} from "../../types.ts";
import { errorMessage } from "../../utils/errorMessage.ts";

const loadRazorpay = () =>
  new Promise<RazorpayCheckout | null>((resolve) => {
    if (window.Razorpay) {
      resolve(window.Razorpay);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(window.Razorpay ?? null);
    script.onerror = () => resolve(null);
    document.body.appendChild(script);
  });

export const usePayWithRazorpay = () => {
  const client = useApolloClient();
  const [payingId, setPayingId] = useState<number | null>(null);
  const [paidId, setPaidId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const verify = async (orderId: number, response: RazorpayResponse) => {
    try {
      await axios.post(`${utilsService}/api/payment/verify`, response, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setPaidId(orderId);
      await client.refetchQueries({ include: [MY_ORDERS] });
    } catch (err) {
      setError(errorMessage(err, "Payment verification failed"));
    }
    setPayingId(null);
  };

  const pay = async (orderId: number) => {
    setPayingId(orderId);
    setError("");

    try {
      const Razorpay = await loadRazorpay();
      if (!Razorpay) {
        setError("Could not load Razorpay");
        setPayingId(null);
        return;
      }

      const { data } = await axios.post<CreatePaymentResponse>(
        `${utilsService}/api/payment/create`,
        { orderId },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      const rzp = new Razorpay({
        key: data.key,
        amount: data.amount,
        currency: data.currency,
        order_id: data.razorpayOrderId,
        name: "Tomato",
        handler: (response) => {
          void verify(orderId, response);
        },
        modal: { ondismiss: () => setPayingId(null) },
      });

      rzp.on("payment.failed", (response) =>
        setError(response.error.description),
      );
      rzp.open();
    } catch (err) {
      setError(errorMessage(err, "Could not start payment"));
      setPayingId(null);
    }
  };

  return { pay, payingId, paidId, error };
};
