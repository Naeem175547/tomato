import { useMutation } from "@apollo/client/react";
import { DECREASE_CART_ITEM } from "../../graphql/cart/mutations.ts";

export const useDecreaseCartItem = () => {
  const [mutate, { error }] = useMutation(DECREASE_CART_ITEM, {
    refetchQueries: ["MyCart"],
    awaitRefetchQueries: true,
  });

  const decreaseCartItem = (menuItemId: number) =>
    mutate({ variables: { menuItemId } });

  return { decreaseCartItem, error };
};
