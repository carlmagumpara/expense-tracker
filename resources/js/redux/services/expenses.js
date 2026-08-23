// Need to use the React-specific entry point to import createApi
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { baseURL } from '@/redux/config';

// Define a service using a base URL and expected endpoints
export const expenseApi = createApi({
  reducerPath: 'expenseApi',
  baseQuery: fetchBaseQuery({
    baseUrl: baseURL,
    prepareHeaders: (headers, { getState }) => {
      const token = getState()?.token?.value || '';
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      headers.set('Accept', 'application/json');
      return headers;
    },
  }),
  refetchOnMountOrArgChange: true,
  tagTypes: ['Expense'],
  endpoints: (builder) => ({
    getExpenses: builder.query({
      query: ({
        search = '',
        page = 1,
        per_page = 10,
        sort_by = 'DESC',
        order_by = 'created_at',
        ...otherProps
      }) =>
        `/expenses?${new URLSearchParams({
          search,
          per_page,
          page,
          sort_by,
          order_by,
          ...otherProps,
        }).toString()}`,
      providesTags: ['Expense'],
    }),
    createExpense: builder.mutation({
      query: (body) => ({
        url: '/expenses',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Expense'],
    }),
    deleteExpense: builder.mutation({
      query: (body) => ({
        url: `/expenses/${body.id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Expense'],
    }),
    updateExpense: builder.mutation({
      query: (body) => ({
        url: `/expenses/${body.id}`,
        method: 'PUT',
        body: body.data,
      }),
      invalidatesTags: ['Expense'],
    }),
  }),
});

// Export hooks
export const {
  useGetExpensesQuery,
  useCreateExpenseMutation,
  useDeleteExpenseMutation,
  useUpdateExpenseMutation,
} = expenseApi;

export default expenseApi;