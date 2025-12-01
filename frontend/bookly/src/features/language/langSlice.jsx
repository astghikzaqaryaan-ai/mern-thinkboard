import { createSlice } from "@reduxjs/toolkit";
import i18n from "../../i18n";

const initialLang = localStorage.getItem("lang") || "hy";

const languageSlice = createSlice({
  name: "language",
  initialState: { lang: initialLang },
  reducers: {
    setLanguage: (state, action) => {
      state.lang = action.payload;           
      localStorage.setItem("lang", action.payload);  
      i18n.changeLanguage(action.payload);   
    },
  },
});

export const { setLanguage } = languageSlice.actions;
export default languageSlice.reducer;
