import { useQuery } from "@apollo/client/react";
import { MY_ORDERS } from "../../graphql/order/queries.ts";

export const useMyOrders = () => {
  const { data, loading, error } = useQuery(MY_ORDERS, {
    fetchPolicy: "network-only",
  });

  return { orders: data?.myOrders ?? [], loading, error };
};
