import { useMutation } from "@apollo/client/react";
import { SET_RESTAURANT_OPEN } from "../../graphql/restaurant/mutations.ts";

export const useSetRestaurantOpen = () => {
  const [mutate, { error }] = useMutation(SET_RESTAURANT_OPEN);

  const setRestaurantOpen = (id: number, isOpen: boolean) =>
    mutate({ variables: { id, isOpen } });

  return { setRestaurantOpen, error };
};
