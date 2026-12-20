import { gql, type TypedDocumentNode } from "@apollo/client";

export const PLACE_ORDER: TypedDocumentNode<{
  placeOrder: { id: number; totalAmount: number };
}> = gql`
  mutation PlaceOrder($input: PlaceOrderInput!) {
    placeOrder(input: $input) {
      id
      totalAmount
    }
  }
`;

export const UPDATE_ORDER_STATUS = gql`
  mutation UpdateOrderStatus($orderId: Int!, $orderStatus: String!) {
    updateOrderStatus(orderId: $orderId, orderStatus: $orderStatus) {
      id
      orderStatus
    }
  }
`;
