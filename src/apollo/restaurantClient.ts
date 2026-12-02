import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { restaurantService } from "../config.ts";
import { authLink } from "./authLink.ts";

export const restaurantClient = new ApolloClient({
  link: authLink.concat(
    new HttpLink({ uri: `${restaurantService}/graphql` }),
  ),
  cache: new InMemoryCache(),
});
