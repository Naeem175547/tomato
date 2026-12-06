import { useMutation } from "@apollo/client/react";
import { SET_MENU_ITEM_AVAILABLE } from "../../graphql/menu-item/mutations.ts";

export const useSetMenuItemAvailable = () => {
  const [mutate, { error }] = useMutation(SET_MENU_ITEM_AVAILABLE);

  const setMenuItemAvailable = (id: number, isAvailable: boolean) =>
    mutate({ variables: { id, isAvailable } });

  return { setMenuItemAvailable, error };
};
