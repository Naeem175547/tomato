import { useMutation } from "@apollo/client/react";
import { ADD_ADDRESS } from "../../graphql/address/mutations.ts";

interface AddressInput {
  mobile: string;
  formattedAddress: string;
  latitude: number;
  longitude: number;
}

export const useAddAddress = () => {
  const [mutate, { loading, error }] = useMutation(ADD_ADDRESS, {
    refetchQueries: ["MyAddresses"],
    awaitRefetchQueries: true,
  });

  const addAddress = async (input: AddressInput) => {
    const { data } = await mutate({ variables: { input } });
    return data?.addAddress.id;
  };

  return { addAddress, loading, error };
};
