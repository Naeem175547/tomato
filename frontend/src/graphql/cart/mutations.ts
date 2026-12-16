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

export const DECREASE_CART_ITEM = gql`
  mutation DecreaseCartItem($menuItemId: Int!) {
    decreaseCartItem(menuItemId: $menuItemId) {
      id
      quantity
      status
    }
  }
`;

export const CLEAR_CART = gql`
  mutation ClearCart {
    clearCart
  }
`;
