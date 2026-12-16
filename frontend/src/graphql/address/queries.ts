import { gql, type TypedDocumentNode } from "@apollo/client";
import type { Address } from "../../types.ts";

export const MY_ADDRESSES: TypedDocumentNode<{ myAddresses: Address[] }> = gql`
  query MyAddresses {
    myAddresses {
      id
      mobile
      formattedAddress
      latitude
      longitude
    }
  }
`;
