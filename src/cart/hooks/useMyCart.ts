import { useQuery } from "@apollo/client/react";
import { MY_CART } from "../../graphql/cart/queries.ts";

export const useMyCart = () => {
  const { data, loading, error } = useQuery(MY_CART, {
    fetchPolicy: "network-only",
  });

  return { cart: data?.myCart, loading, error };
};
