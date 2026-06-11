import useSWR from "swr";
import { fetchInvoices } from "@/services/shop.service";

export function useInvoices(page: number) {
  const { data, error, isLoading } = useSWR(
    ["shop", "invoices", page],
    () => fetchInvoices(page),
    {
      keepPreviousData: true,
      revalidateOnFocus: false,
    },
  );

  return {
    invoices: data?.invoices ?? [],
    total: data?.total ?? 0,
    totalPages: data?.totalPages ?? 1,
    isLoading,
    error,
  };
}
