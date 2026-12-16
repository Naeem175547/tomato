import { gql, type TypedDocumentNode } from "@apollo/client";
import type { MyCart } from "../../types.ts";

export const MY_CART: TypedDocumentNode<{ myCart: MyCart }> = gql`
  query MyCart {
    myCart {
      subtotal
      cartLength
      items {
        id
        quantity
        menuItem {
          id
          name
          description
          price
          image
          isAvailable
        }
        restaurant {
          id
          name
        }
      }
    }
  }
`;
