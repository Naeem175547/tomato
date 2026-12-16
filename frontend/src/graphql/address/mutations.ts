import { gql, type TypedDocumentNode } from "@apollo/client";

export const ADD_ADDRESS: TypedDocumentNode<{ addAddress: { id: number } }> = gql`
  mutation AddAddress($input: CreateAddressInput!) {
    addAddress(input: $input) {
      id
    }
  }
`;

export const DELETE_ADDRESS = gql`
  mutation DeleteAddress($id: Int!) {
    deleteAddress(id: $id) {
      id
    }
  }
`;
