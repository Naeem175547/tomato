import { useMutation } from "@apollo/client/react";
import { ADD_TO_CART } from "../../graphql/cart/mutations.ts";

export const useAddToCart = (refetchCart = false) => {
  const [mutate, { error }] = useMutation(ADD_TO_CART, {
    refetchQueries: refetchCart ? ["MyCart"] : [],
    awaitRefetchQueries: true,
  });

  const addToCart = (menuItemId: number) =>
    mutate({ variables: { menuItemId } });

  return { addToCart, error };
};
