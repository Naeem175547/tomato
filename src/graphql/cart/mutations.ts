import { gql } from "@apollo/client";

export const ADD_TO_CART = gql`
  mutation AddToCart($menuItemId: Int!) {
    addToCart(menuItemId: $menuItemId) {
      id
      menuItemId
      quantity
    }
  }
`;
