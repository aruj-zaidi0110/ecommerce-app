import axiosClient from "../api/axiosClient";
import type { LoginRequest, LoginResponse, RefreshTokenRequest, RefreshTokenResponse } from "../types/auth";
import type { RegisterRequest } from "../types/register";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export const login = async(request:LoginRequest):Promise<LoginResponse>=>{
    const response = await axiosClient.post<LoginResponse>(
        `${API_URL}/auth/login`, request
    );
    return response.data;
}

export const register = async(request:RegisterRequest)=>{
    const response = await axiosClient.post(`${API_URL}/auth/register`, request);
    return response.data;
}

export const refreshAccessToken = async (
    request: RefreshTokenRequest
): Promise<RefreshTokenResponse> => {

    const response =
        await axiosClient.post<RefreshTokenResponse>(
            `${API_URL}/auth/refresh`,
            request
        );

    return response.data;
};