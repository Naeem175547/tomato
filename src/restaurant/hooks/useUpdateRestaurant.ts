import { useMutation } from "@apollo/client/react";
import { UPDATE_RESTAURANT } from "../../graphql/restaurant/mutations.ts";

export const useUpdateRestaurant = () => {
  const [mutate, { error }] = useMutation(UPDATE_RESTAURANT);

  const updateRestaurant = (
    id: number,
    input: { name: string; phone: string; description: string },
  ) => mutate({ variables: { id, input } });

  return { updateRestaurant, error };
};
