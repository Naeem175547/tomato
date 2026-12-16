import { useQuery } from "@apollo/client/react";
import { RESTAURANT } from "../../graphql/restaurant/queries.ts";

export const useRestaurant = (id: number) => {
  const { data, loading, error } = useQuery(RESTAURANT, {
    variables: { id },
  });

  return { restaurant: data?.restaurant, loading, error };
};
