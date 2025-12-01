import { createSelector, createEntityAdapter } from "@reduxjs/toolkit";
import { apiSlice } from "../../app/api/apiSlice";
import { store } from "../../app/store"; 

const categoriesAdapter = createEntityAdapter({});

const initialState = categoriesAdapter.getInitialState();


const getCurrentLang = () => store.getState().language.lang || "hy";

export const categoriesApiSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getCategories: builder.query({
      query: ({ page = 1, limit = 20, search = "" }) => ({
        url: `/categories?page=${page}&limit=${limit}&search=${search}`,
        method: "GET",
      }),
      transformResponse: responseData => {
        const lang = getCurrentLang();
        const loadedCategories = responseData.categories.map(cat => {
          cat.id = cat._id;
          cat.displayName = cat.translations?.[lang] || cat.name;
          return cat;
        });
        return categoriesAdapter.setAll(initialState, loadedCategories);
      },
      providesTags: (result, error, arg) => {
        if (result?.ids) {
          return [
            { type: "Category", id: "LIST" },
            ...result.ids.map(id => ({ type: "Category", id })),
          ];
        } else return [{ type: "Category", id: "LIST" }];
      },
    }),

    getCategoryByIdOrSlug: builder.query({
      query: idOrSlug => `/categories/${idOrSlug}`,
      transformResponse: responseData => {
        const lang = getCurrentLang();
        const cat = responseData.category;
        return {
          ...cat,
          id: cat._id,
          displayName: cat.translations?.[lang] || cat.name,
        };
      },
      providesTags: (result, error, arg) => [{ type: "Category", id: arg }],
    }),

    createCategory: builder.mutation({
      query: categoryData => ({
        url: "/categories",
        method: "POST",
        body: categoryData, 
      }),
      invalidatesTags: [{ type: "Category", id: "LIST" }],
    }),

    updateCategory: builder.mutation({
      query: ({ id, ...categoryData }) => ({
        url: `/categories/${id}`,
        method: "PATCH",
        body: categoryData,
      }),
      invalidatesTags: (result, error, arg) => [{ type: "Category", id: arg.id }],
    }),

    deleteCategory: builder.mutation({
      query: id => ({
        url: `/categories/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, arg) => [{ type: "Category", id: arg }],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetCategoryByIdOrSlugQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoriesApiSlice;

export const selectCategoriesResult = categoriesApiSlice.endpoints.getCategories.select();

const selectCategoriesData = createSelector(
  selectCategoriesResult,
  categoriesResult => categoriesResult.data 
);

export const {
  selectAll: selectAllCategories,
  selectById: selectCategoryById,
  selectIds: selectCategoryIds,
} = categoriesAdapter.getSelectors(state => selectCategoriesData(state) ?? initialState);
