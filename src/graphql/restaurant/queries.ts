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
