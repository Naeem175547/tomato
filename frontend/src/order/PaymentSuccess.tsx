import { Link, useSearchParams } from "react-router-dom";
import { useVerifyStripe } from "./hooks/useVerifyStripe.ts";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const { loading, orderId, error } = useVerifyStripe(
    searchParams.get("session_id"),
  );

  return (
    <div className="space-y-2 p-6">
      {loading && <p className="text-gray-500">Checking your payment...</p>}

      {error && <p className="text-red-500">{error}</p>}

      {orderId && (
        <>
          <h1 className="text-2xl font-bold">Payment successful</h1>
          <p className="text-gray-700">Order #{orderId} is paid</p>
        </>
      )}

      {!loading && (
        <Link
          to="/orders"
          className="block text-sm text-[#E23744] hover:underline"
        >
          View my orders
        </Link>
      )}
    </div>
  );
};

export default PaymentSuccess;
