import { useMutation } from "@apollo/client/react";
import { CLEAR_CART } from "../../graphql/cart/mutations.ts";

export const useClearCart = () => {
  const [mutate, { loading, error }] = useMutation(CLEAR_CART, {
    refetchQueries: ["MyCart"],
    awaitRefetchQueries: true,
  });

  const clearCart = () => mutate();
  return { clearCart, loading, error };
};
