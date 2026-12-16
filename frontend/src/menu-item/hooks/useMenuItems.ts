import { useQuery } from "@apollo/client/react";
import { MENU_ITEMS } from "../../graphql/menu-item/queries.ts";

export const useMenuItems = (restaurantId: number) => {
  const { data, loading, error } = useQuery(MENU_ITEMS, {
    variables: { restaurantId },
  });

  return { menuItems: data?.menuItems ?? [], loading, error };
};
