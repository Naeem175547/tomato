import { gql, type TypedDocumentNode } from "@apollo/client";
import type { Order } from "../../types.ts";

export const MY_ORDERS: TypedDocumentNode<{ myOrders: Order[] }> = gql`
  query MyOrders {
    myOrders {
      id
      restaurantId
      restaurantName
      totalAmount
      orderStatus
      paymentStatus
      paymentMethod
      createdAt
      items {
        id
        name
        price
        quantity
      }
    }
  }
`;
