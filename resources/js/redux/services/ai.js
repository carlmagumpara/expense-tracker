// Need to use the React-specific entry point to import createApi
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { baseURL } from '@/redux/config';

// Define a service using a base URL and expected endpoints
export const chatApi = createApi({
  reducerPath: 'chatApi',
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
  tagTypes: ['AI'],
  endpoints: (builder) => ({
    getMessages: builder.query({
      query: props =>
        `/ai?${new URLSearchParams(props).toString()}`,
      providesTags: ['AI'],
    }),
    createMessage: builder.mutation({
      query: (body) => ({
        url: '/ai',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['AI'],
    }),
  }),
});

// Export hooks
export const {
  useGetMessagesQuery,
  useCreateMessageMutation,
} = chatApi;

export default chatApi;