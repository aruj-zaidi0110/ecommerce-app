import { createSlice } from "@reduxjs/toolkit";
import type { AuthState } from "../../types/authState";

const initialState: AuthState = {
  token: localStorage.getItem("token"),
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
       
        localStorage.setItem("token",action.payload.token);
        localStorage.setItem("userName",action.payload.userName);
         localStorage.setItem("role", action.payload.role);

     },

     logout: (state) => {
  state.token = null;
  state.userName = null;
  state.isAuthenticated = false;
  state.role = null;
  localStorage.removeItem("token");
  localStorage.removeItem("userName");
   localStorage.removeItem("role");
}
    }
});

export const {loginSuccess, logout} = authSlice.actions;
export default authSlice.reducer;


