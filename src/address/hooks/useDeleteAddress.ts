import { useMutation } from "@apollo/client/react";
import { DELETE_ADDRESS } from "../../graphql/address/mutations.ts";

export const useDeleteAddress = () => {
  const [mutate, { loading, error }] = useMutation(DELETE_ADDRESS, {
    refetchQueries: ["MyAddresses"],
    awaitRefetchQueries: true,
  });

  const deleteAddress = (id: number) => mutate({ variables: { id } });

  return { deleteAddress, loading, error };
};
