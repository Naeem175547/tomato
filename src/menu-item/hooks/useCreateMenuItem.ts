import { useMutation } from "@apollo/client/react";
import { CREATE_MENU_ITEM } from "../../graphql/menu-item/mutations.ts";

export const useCreateMenuItem = () => {
  const [mutate, { loading, error }] = useMutation(CREATE_MENU_ITEM, {
    refetchQueries: ["MenuItems"],
  });

  const createMenuItem = (input: {
    restaurantId: number;
    name: string;
    description?: string;
    price: number;
    image?: string;
  }) => mutate({ variables: { input } });

  return { createMenuItem, loading, error };
};
