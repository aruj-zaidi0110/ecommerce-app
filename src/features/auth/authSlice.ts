import { createSlice } from "@reduxjs/toolkit";
import type { AuthState } from "../../types/authState";
import { tokenService } from "../../services/tokenService";

const initialState: AuthState = {
  token: tokenService.getAccessToken(),
  userName: localStorage.getItem("userName"),
  role: localStorage.getItem("role"),
  isAuthenticated:
    !!localStorage.getItem("token")
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers:{
     loginSuccess: (state,action)=> {
        state.token = action.payload.token;
        state.userName = action.payload.userName;
        state.isAuthenticated = true;
        state.role = action.payload.role;
       
        tokenService.setAccessToken(action.payload.token);
        tokenService.setRefreshToken(action.payload.refreshToken);
        localStorage.setItem("userName",action.payload.userName);
         localStorage.setItem("role", action.payload.role);

     },

     logout: (state) => {
  state.token = null;
  state.userName = null;
  state.isAuthenticated = false;
  state.role = null;
 tokenService.clear();
}
    }
});

export const {loginSuccess, logout} = authSlice.actions;
export default authSlice.reducer;


