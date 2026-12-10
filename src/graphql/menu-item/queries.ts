import { gql, type TypedDocumentNode } from "@apollo/client";
import type { MenuItem } from "../../types.ts";

export const MENU_ITEMS: TypedDocumentNode<{ menuItems: MenuItem[] }> = gql`
  query MenuItems($restaurantId: Int!) {
    menuItems(restaurantId: $restaurantId) {
      id
      name
      description
      price
      image
      isAvailable
    }
  }
`;
