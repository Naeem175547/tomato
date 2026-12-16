import { useMutation } from "@apollo/client/react";
import { CREATE_RESTAURANT } from "../../graphql/restaurant/mutations.ts";

export const useCreateRestaurant = () => {
  const [mutate, { loading, error }] = useMutation(CREATE_RESTAURANT);

  const createRestaurant = (input: {
    name: string;
    phone: string;
    description?: string;
    latitude: number;
    longitude: number;
    formattedAddress?: string;
    image?: string;
  }) => mutate({ variables: { input } });

  return { createRestaurant, loading, error };
};
