import { Link } from "react-router-dom";
import { useRiderProfile } from "./hooks/useRiderProfile.ts";
import RiderProfileForm from "./RiderProfileForm.tsx";

const RiderPage = () => {
  const { rider, setRider, loading, error } = useRiderProfile();
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto max-w-md space-y-4">
        <Link to="/" className="text-sm text-[#E23744] hover:underline">
          Back to Home
        </Link>

        <h1 className="text-2xl font-bold">Rider</h1>
        {loading && <p className="text-gray-500">Loading profile...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {!loading && !error && !rider && (
          <RiderProfileForm onCreated={setRider} />
        )}
        {rider && (
          <div className="space-y-2 rounded-lg bg-white p-4 shadow-sm">
            <p className="text-sm">
              <span className="text-gray-500">Phone:</span> {rider.phone}
            </p>
            <p className="text-sm">
              <span className="text-gray-500">Driving licence:</span>{" "}
              {rider.drivingLicenseNumber}
            </p>
            <p className="text-sm">
              <span className="text-gray-500">Verified:</span>{" "}
              {rider.isVerified ? (
                <span className="font-semibold text-green-600">Yes</span>
              ) : (
                <span className="font-semibold text-orange-500">
                  Waiting for admin
                </span>
              )}
            </p>
            <p className="text-sm">
              <span className="text-gray-500">Status:</span>{" "}
              {rider.isAvailable ? (
                <span className="font-semibold text-green-600">Online</span>
              ) : (
                <span className="font-semibold text-gray-500">Offline</span>
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RiderPage;
