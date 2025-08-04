import { useMutation, useQuery, UseQueryOptions } from '@tanstack/react-query';
import { apiRequest } from '../../services/api-client';
import { ApiResponse, PaginatedResponse, QueryError } from '../../types/query.types';

interface User {
  fname: string;
  lname: string;
  email: string;
  password: string;
}

interface GetUsersParams {
  page?: number;
  limit?: number;
  search?: string;
}

// Query key factory
export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (params: GetUsersParams) => [...userKeys.lists(), params] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: number) => [...userKeys.details(), id] as const,
};

// Get users query
export const useUsers = (
  params: GetUsersParams = {},
  options?: UseQueryOptions<PaginatedResponse<any>, QueryError>
) => {
  return useQuery({
    queryKey: userKeys.list(params),
    queryFn: () =>
      apiRequest<PaginatedResponse<any>>({
        url: 'getall',
        method: 'GET',
        params,
      }),
    ...options,
  });
};

// Get single user query
export const useUser = (
  id: number,
  options?: UseQueryOptions<ApiResponse<User>, QueryError>
) => {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () =>
      apiRequest<ApiResponse<User>>({
        url: `/users/${id}`,
        method: 'GET',
      }),
    ...options,
  });
};

// Create user mutation
export const useCreateUser = () => {
  return useMutation({
    mutationFn: (userData: Omit<User, 'id'>) =>
      apiRequest<ApiResponse<User>>({
        url: 'create',
        method: 'POST',
        data: userData,
      }),
  });
}; 