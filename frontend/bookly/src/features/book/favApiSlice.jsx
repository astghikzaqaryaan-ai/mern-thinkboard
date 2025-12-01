import { apiSlice } from "../../app/api/apiSlice";

export const favoriteApiSlice =
    apiSlice.injectEndpoints({
        endpoints: (builder) => ({
            getCollections: builder.query({
                query: (colId) => `/favorites/collection/${colId}`,
                providesTags: (result, error, colId) => [{ type: "Collection", id: colId }],
                keepUnusedDataFor: 0,
                refetchOnMountOrArgChange: true,
            }),

            craeteCollection: builder.mutation({
                query: (name) => ({
                    url: "/favorites/collection",
                    method: "POST",
                    body: { name }
                }),
                invalidatesTags: ["Collection"]
            }),
            getAllCollections: builder.query({
                query: () => "/favorites/collections",
                providesTags: (result) =>
                    result
                        ? [
                            ...result.collections.map((col) => ({
                                type: "Collection",
                                id: col._id,
                            })),
                        ]
                        : ["Collection"],
                keepUnusedDataFor: 0,
                refetchOnMountOrArgChange: true,
            }),
            addToCollection: builder.mutation({
                query: ({ bookId, name }) => ({
                    url: "/favorites/collection/toggle",
                    method: "POST",
                    body: { bookId, name }
                }),
                invalidatesTags: ["Collection"]
            }),
            removeMultipleFavorites: builder.mutation({
                query: (bookIds) => ({
                    url: "/favorites/remove-multiple",
                    method: "POST",
                    body: { bookIds }
                }),
                invalidatesTags: ["Collection"]
            })
        })
    })

export const {
    useGetCollectionsQuery,
    useGetAllCollectionsQuery,
    useAddToCollectionMutation,
    useCraeteCollectionMutation,
    useRemoveMultipleFavoritesMutation
} = favoriteApiSlice