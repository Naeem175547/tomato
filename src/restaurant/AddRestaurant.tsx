import { Link } from "react-router-dom";

const AddRestaurant = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-2xl font-bold">Add Restaurant</h1>

        <Link to="/my-restaurants" className="text-sm text-[#E23744] hover:underline">
          Back to My Restaurants
        </Link>
      </div>
    </div>
  );
};

export default AddRestaurant;
