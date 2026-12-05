import { gql } from "@apollo/client";

export const CREATE_RESTAURANT = gql`
  mutation CreateRestaurant($input: CreateRestaurantInput!) {
    createRestaurant(input: $input) {
      id
      name
    }
  }
`;

export const SET_RESTAURANT_OPEN = gql`
  mutation SetRestaurantOpen($id: Int!, $isOpen: Boolean!) {
    setRestaurantOpen(id: $id, isOpen: $isOpen) {
      id
      isOpen
    }
  }
`;

export const UPDATE_RESTAURANT = gql`
  mutation UpdateRestaurant($id: Int!, $input: UpdateRestaurantInput!) {
    updateRestaurant(id: $id, input: $input) {
      id
      name
      phone
      description
    }
  }
`;
