import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  isAuth: false,
  username: "",
  role: "",
  code: "",
  email: "",
};
export const auth = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logOut: () => {
      return {
        isAuth: false,
        username: "",
        role: "",
        code: "",
        email: "",
      };
    },
    logIn: (state, action) => {
      return {
        isAuth: true,
        username: action.payload.username,
        role: action.payload.role,
        code: action.payload.code,
        email: action.payload.email,
      };
    },
  },
});
export const { logOut, logIn } = auth.actions;
export const authReducer = auth.reducer;
