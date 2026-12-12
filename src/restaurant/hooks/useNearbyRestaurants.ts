import { useQuery } from "@apollo/client/react";
import { NEARBY_RESTAURANTS } from "../../graphql/restaurant/queries.ts";

export const useNearbyRestaurants = (
  latitude: number | null,
  longitude: number | null,
) => {
  const { data, loading, error } = useQuery(NEARBY_RESTAURANTS, {
    variables: { latitude, longitude, radiusKm: 50 },
    skip: latitude === null || longitude === null,
  });

  return { restaurants: data?.nearbyRestaurants ?? [], loading, error };
};
