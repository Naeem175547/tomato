import { useQuery } from "@apollo/client/react";
import { RESTAURANT_ORDERS } from "../../graphql/order/queries.ts";

export const useRestaurantOrders = (restaurantId: number) => {
  const { data, loading, error } = useQuery(RESTAURANT_ORDERS, {
    variables: { restaurantId },
    fetchPolicy: "network-only",
  });

  return { orders: data?.restaurantOrders ?? [], loading, error };
};
