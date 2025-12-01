import {
    createSelector,
    createEntityAdapter
} from "@reduxjs/toolkit";
import { apiSlice } from "../../app/api/apiSlice"

const booksAdapter = createEntityAdapter({})

const initialState = booksAdapter.getInitialState()

export const booksApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getBooks: builder.query({
            query: ({ page = 1, limit = 10, categorySlug, search, tag }) => {
                let url = `/books?page=${page}&limit=${limit}`;
                if (categorySlug) url += `&categorySlug=${categorySlug}`;
                if (search) url += `&search=${encodeURIComponent(search)}`;
                if (tag) url += `&tag=${encodeURIComponent(tag)}`;
                return {
                    url,
                    validateStatus: (response, result) =>
                        response.status === 200 && !result.isError,
                };
            },
            transformResponse: responseData => {
                console.log("Backend response:", responseData);

                if (!responseData?.books) {
                    return { books: [], totalPages: 0, totalBooks: 0, page: 1 };
                }
                const loadedBooks = responseData.books.map((book) => ({
                    ...book,
                    id: book._id,
                }));
                return {
                    books: loadedBooks,
                    totalPages: responseData.totalPages || 1,
                    totalBooks: responseData.totalBooks || 0,
                    page: responseData.page || 1,
                };
            },
            providesTags: (result, error, arg) => {
                if (result?.books) {
                    return [
                        { type: 'Book', id: 'LIST' },
                        ...result.books.map(b => ({ type: 'Book', id: b.id }))
                    ]
                } else return [{ type: 'Book', id: 'LIST' }]
            }
        }),

        getBook: builder.query({
            query: (id) => `/books/${id}`,
            transformResponse: responseData => ({
                ...responseData,
                id: responseData._id
            }),
            providesTags: (result) => [{ type: 'Book', id: result?.id }]
        }),
        getBookBySlug: builder.query({
            query: (slug) => `/books/slug/${slug}`,
            transformResponse: responseData => {
                if (!responseData?.book) return null;
                return {
                    ...responseData.book,
                    id: responseData.book._id
                };
            },
            providesTags: (result) => [{ type: 'Book', id: result?.id }]
        }),

        addNewBook: builder.mutation({
            query: formData => ({
                url: '/books',
                method: 'POST',
                body: formData,
            }),
            invalidatesTags: [
                { type: 'Book', id: "LIST" }
            ]
        }),
        updateBook: builder.mutation({
            query: ({ id, data }) => ({
                url: `/books/${id}`,
                method: "PATCH",
                body: data,
            }),
        }),

        deleteBook: builder.mutation({
            query: ({ id }) => ({
                url: `/books/${id}`,
                method: 'DELETE',
                body: { id }
            }),
            invalidatesTags: (result, error, arg) => [
                { type: 'Book', id: arg.id }
            ]
        }),
        rateBook: builder.mutation({
            query: ({ bookId, rating }) => ({
                url: `/books/${bookId}/rate`,
                method: 'POST',
                body: { rating },
            }),
            invalidatesTags: ['Book'],
        }),
        removeRating: builder.mutation({
            query: (bookId) => ({
                url: `/books/${bookId}/rate`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Book'],
        }),

    }),
})

export const {
    useGetBooksQuery,
    useGetBookQuery,
    useGetBookBySlugQuery,
    useAddNewBookMutation,
    useUpdateBookMutation,
    useDeleteBookMutation,
    useRateBookMutation,
    useRemoveRatingMutation
} = booksApiSlice

export const selectBooksResult = booksApiSlice.endpoints.getBooks.select()


const selectBooksData = createSelector(
    selectBooksResult,
    booksResult => booksResult.data
)

export const {
    selectAll: selectAllBooks,
    selectById: selectBookById,
    selectIds: selectBookIds

} = booksAdapter.getSelectors(state => selectBooksData(state) ?? initialState)