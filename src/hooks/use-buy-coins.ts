import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import { fetchPackages, checkout } from "@/services/shop.service";

export function usePackages() {
  const { data, error, isLoading } = useSWR(
    ["shop", "packages"],
    fetchPackages,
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
    (_key: string[], { arg }: { arg: { packageId: number } }) =>
      checkout(arg.packageId),
  );
}
