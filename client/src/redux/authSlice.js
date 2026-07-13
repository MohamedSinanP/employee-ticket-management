import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
  accessToken: "",
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess(state, action) {
      state.isAuthenticated = true;
      state.accessToken = action.payload.accessToken;
      state.user = action.payload.user;
    },

    updateAccessToken(state, action) {
      state.accessToken = action.payload;
    },

    logout(state) {
      state.isAuthenticated = false;
      state.accessToken = "";
      state.user = null;
    },
  },
});

export const {
  loginSuccess,
  updateAccessToken,
  logout,
} = authSlice.actions;

export default authSlice.reducer;