import { gql } from "@apollo/client";

export const MENU_ITEMS = gql`
  query MenuItems($restaurantId: Int!) {
    menuItems(restaurantId: $restaurantId) {
      id
      name
      description
      price
      isAvailable
    }
  }
`;
