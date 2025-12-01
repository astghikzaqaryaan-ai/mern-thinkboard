import { apiSlice } from "../../app/api/apiSlice";

export const notesApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getNotesByBook: builder.query({
            query: (bookId) => `/notes/book/${bookId}`,
            providesTags: (result, error, bookId) =>
                result
                    ? [
                        ...result.map(({ _id }) => ({ type: 'Notes', id: _id })),
                        { type: 'Notes', id: 'BOOK' + bookId },
                    ]
                    : [{ type: 'Notes', id: 'BOOK' + bookId }],
        }),
        getNotesByUser: builder.query({
            query: () => `/notes/user`,
            transformResponse: (response) => response.notes || [], 
            providesTags: (result) =>
                result
                    ? [...result.map(({ _id }) => ({ type: "Notes", id: _id })), { type: "Notes", id: "USER" }]
                    : [{ type: "Notes", id: "USER" }],
        }),

        createNote: builder.mutation({
            query: (data) => ({
                url: "/notes",
                method: "POST",
                body: data,
            }),
            invalidatesTags: (result, error, data) => [
                { type: 'Notes', id: 'USER' },
                { type: 'Notes', id: 'BOOK' + data.book },
            ],
        }),

        updateNote: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `/notes/${id}`,
                method: "PUT",
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Notes', id },
                { type: 'Notes', id: 'USER' },
            ],
        }),

        deleteNote: builder.mutation({
            query: (id) => ({
                url: `/notes/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: (result, error, id) => [
                { type: 'Notes', id },
                { type: 'Notes', id: 'USER' },
            ],
        }),

        toggleNoteLike: builder.mutation({
            query: (noteId) => ({
                url: `/notes/like/${noteId}`,
                method: "PUT"
            }),
            invalidatesTags: (result, error, noteId) => [
                { type: "Notes", id: noteId },
                { type: "Notes", id: "USER" },
            ]
        })


    }),
});

export const {
    useGetNotesByBookQuery,
    useGetNotesByUserQuery,
    useCreateNoteMutation,
    useUpdateNoteMutation,
    useDeleteNoteMutation,
    useToggleNoteLikeMutation,
} = notesApiSlice;
