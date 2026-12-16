import { useMutation } from "@apollo/client/react";
import { PLACE_ORDER } from "../../graphql/order/mutations.ts";

export const usePlaceOrder = () => {
  const [mutate, { loading, error }] = useMutation(PLACE_ORDER, {
    refetchQueries: ["MyCart"],
    awaitRefetchQueries: true,
  });

  const placeOrder = async (addressId: number, paymentMethod: string) => {
    const { data } = await mutate({
      variables: { input: { addressId, paymentMethod } },
    });
    return data?.placeOrder;
  };

  return { placeOrder, loading, error };
};
