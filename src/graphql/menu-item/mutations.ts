import { gql } from "@apollo/client";

export const CREATE_MENU_ITEM = gql`
  mutation CreateMenuItem($input: CreateMenuItemInput!) {
    createMenuItem(input: $input) {
      id
      name
    }
  }
`;

export const SET_MENU_ITEM_AVAILABLE = gql`
  mutation SetMenuItemAvailable($id: Int!, $isAvailable: Boolean!) {
    setMenuItemAvailable(id: $id, isAvailable: $isAvailable) {
      id
      isAvailable
    }
  }
`;
