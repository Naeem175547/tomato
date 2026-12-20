import { gql, type TypedDocumentNode } from "@apollo/client";
import type { Order, SellerOrder } from "../../types.ts";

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

export const RESTAURANT_ORDERS: TypedDocumentNode<{
  restaurantOrders: SellerOrder[];
}> = gql`
  query RestaurantOrders($restaurantId: Int!) {
    restaurantOrders(restaurantId: $restaurantId) {
      id
      restaurantId
      restaurantName
      totalAmount
      orderStatus
      paymentStatus
      paymentMethod
      createdAt
      formattedAddress
      mobile
      items {
        id
        name
        price
        quantity
      }
    }
  }
`;
