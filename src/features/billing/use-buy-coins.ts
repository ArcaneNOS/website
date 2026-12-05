import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import { fetchPackages, checkout } from "@/features/billing/billing-api";
import type { CheckoutItem, CheckoutProvider } from "@/features/billing/types";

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
    (
      _key: string[],
      { arg }: { arg: { items: CheckoutItem[]; provider: CheckoutProvider } },
    ) => checkout(arg.items, arg.provider),
  );
}
