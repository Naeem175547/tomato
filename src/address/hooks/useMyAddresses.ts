import { useQuery } from "@apollo/client/react";
import { MY_ADDRESSES } from "../../graphql/address/queries.ts";

export const useMyAddresses = () => {
  const { data, loading, error } = useQuery(MY_ADDRESSES);
  return { addresses: data?.myAddresses ?? [], loading, error };
};
