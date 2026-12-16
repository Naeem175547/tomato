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
