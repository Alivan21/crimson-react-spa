import {
  QueryClient,
  type QueryKey,
  type UseQueryOptions,
  useQuery as useQueryOriginal,
} from "@tanstack/react-query";
import type { TErrorResponse } from "@/common/types/base-response";
import type { AxiosError } from "axios";

export const useQuery = <
  TQueryFnData = unknown,
  TError = AxiosError<TErrorResponse>,
  TData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey,
>(
  options: UseQueryOptions<TQueryFnData, TError, TData, TQueryKey>,
  queryClient?: QueryClient
) => {
  return useQueryOriginal<TQueryFnData, TError, TData, TQueryKey>(options, queryClient);
};
