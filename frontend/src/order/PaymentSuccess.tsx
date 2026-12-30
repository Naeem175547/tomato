import { Link, useSearchParams } from "react-router-dom";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <div className="space-y-2 p-6">
      <h1 className="text-2xl font-bold">Payment</h1>
      <p className="text-sm text-gray-500">Session: {sessionId}</p>
      <Link
        to="/orders"
        className="block text-sm text-[#E23744] hover:underline"
      >
        View my orders
      </Link>
    </div>
  );
};

export default PaymentSuccess;
