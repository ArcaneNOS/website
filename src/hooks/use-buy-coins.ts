import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import { fetchPackages, checkout } from "@/services/shop.service";
import type { CheckoutItem } from "@/types/api";

export function usePackages() {
  const { data, error, isLoading } = useSWR(
    ["shop", "packages"],
    fetchPackages,
    {
      dedupingInterval: 5 * 60 * 1000,
      keepPreviousData: true,
      revalidateOnFocus: false,
    },
  );

  return {
    packages: data?.packages ?? [],
    isLoading,
    error,
  };
}

export function useCheckout() {
  return useSWRMutation(
    ["shop", "checkout"],
    (_key: string[], { arg }: { arg: { items: CheckoutItem[] } }) =>
      checkout(arg.items),
  );
}
