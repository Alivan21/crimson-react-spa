import {
  QueryClient,
  type QueryKey,
  type UseSuspenseQueryOptions,
  useSuspenseQuery as useSuspenseQueryOriginal,
} from "@tanstack/react-query";
import type { TErrorResponse } from "@/common/types/base-response";
import type { AxiosError } from "axios";

export const useSuspenseQuery = <
  TQueryFnData = unknown,
  TError = AxiosError<TErrorResponse>,
  TData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey,
>(
  options: UseSuspenseQueryOptions<TQueryFnData, TError, TData, TQueryKey>,
  queryClient?: QueryClient
) => {
  return useSuspenseQueryOriginal<TQueryFnData, TError, TData, TQueryKey>(options, queryClient);
};
