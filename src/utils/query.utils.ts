import { QueryClient } from '@tanstack/react-query';

export const invalidateQueries = async (
  queryClient: QueryClient,
  queryKey: unknown[]
) => {
  await queryClient.invalidateQueries({ queryKey });
};

export const prefetchQuery = async <T>(
  queryClient: QueryClient,
  queryKey: unknown[],
  queryFn: () => Promise<T>
) => {
  await queryClient.prefetchQuery({
    queryKey,
    queryFn,
  });
};

export const setQueryData = <T>(
  queryClient: QueryClient,
  queryKey: unknown[],
  data: T
) => {
  queryClient.setQueryData(queryKey, data);
};

export const getQueryData = <T>(
  queryClient: QueryClient,
  queryKey: unknown[]
): T | undefined => {
  return queryClient.getQueryData<T>(queryKey);
};

export const removeQueries = (
  queryClient: QueryClient,
  queryKey: unknown[]
) => {
  queryClient.removeQueries({ queryKey });
}; 