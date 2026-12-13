import { gql, type TypedDocumentNode } from "@apollo/client";
import type { Restaurant } from "../../types.ts";

export const MY_RESTAURANTS = `
  query {
    myRestaurants {
      id
      name
      phone
      description
      formattedAddress
      image
      isOpen
      isVerified
    }
  }
`;

export const NEARBY_RESTAURANTS: TypedDocumentNode<{
  nearbyRestaurants: Restaurant[];
}> = gql`
  query NearbyRestaurants($latitude: Float!, $longitude: Float!, $radiusKm: Float) {
    nearbyRestaurants(latitude: $latitude, longitude: $longitude, radiusKm: $radiusKm) {
      id
      name
      phone
      description
      formattedAddress
      image
      isOpen
      isVerified
      distanceKm
    }
  }
`;

export const RESTAURANT: TypedDocumentNode<{ restaurant: Restaurant }> = gql`
  query Restaurant($id: Int!) {
    restaurant(id: $id) {
      id
      name
      phone
      description
      formattedAddress
      image
      isOpen
      isVerified
    }
  }
`;
