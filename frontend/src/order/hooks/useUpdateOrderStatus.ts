import { useMutation } from "@apollo/client/react";
import { UPDATE_ORDER_STATUS } from "../../graphql/order/mutations.ts";

export const useUpdateOrderStatus = () => {
  const [mutate, { error }] = useMutation(UPDATE_ORDER_STATUS, {
    refetchQueries: ["RestaurantOrders"],
    awaitRefetchQueries: true,
  });

  const updateOrderStatus = (orderId: number, orderStatus: string) =>
    mutate({ variables: { orderId, orderStatus } });

  return { updateOrderStatus, error };
};
