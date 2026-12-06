import { useMutation } from "@apollo/client/react";
import { DELETE_MENU_ITEM } from "../../graphql/menu-item/mutations.ts";

export const useDeleteMenuItem = () => {
  const [mutate, { error }] = useMutation(DELETE_MENU_ITEM, {
    refetchQueries: ["MenuItems"],
  });

  const deleteMenuItem = (id: number) => mutate({ variables: { id } });

  return { deleteMenuItem, error };
};
