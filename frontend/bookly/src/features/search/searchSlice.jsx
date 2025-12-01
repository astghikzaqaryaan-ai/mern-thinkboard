import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  recentSearches: [],
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    addRecentSearch: (state, action) => {
      const term = action.payload;
      if (!state.recentSearches.includes(term)) {
        state.recentSearches.unshift(term);
        if (state.recentSearches.length > 5) state.recentSearches.pop();
      }
    },
  },
});

export const { addRecentSearch } = searchSlice.actions;
export default searchSlice.reducer;
