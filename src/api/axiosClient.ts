import axios from "axios";
import { tokenService } from "../services/tokenService";
import type {InternalAxiosRequestConfig} from "axios";
import { refreshAccessToken } from "../services/authService";

interface RetryRequestConfig
    extends InternalAxiosRequestConfig {

    _retry?: boolean;
}

const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers:{
     "Content-Type": "application/json",
    },
});

axiosClient.interceptors.request.use(
    (config) => {

        const token =
            tokenService.getAccessToken();

        if (token) {

            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);
axiosClient.interceptors.response.use(
    (response) => response,
    async (error) => {

    const originalRequest =
        error.config as RetryRequestConfig;

    if (
        error.response?.status !== 401 ||
        originalRequest._retry
    ) {
        return Promise.reject(error);
    }

    const refreshToken =
        tokenService.getRefreshToken();

    if (!refreshToken) {
        return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {

        const refreshResponse =
            await refreshAccessToken({
                refreshToken
            });

        tokenService.setAccessToken(
            refreshResponse.accessToken
        );

        tokenService.setRefreshToken(
            refreshResponse.refreshToken
        );

        if (originalRequest.headers) {
            originalRequest.headers.Authorization =
                `Bearer ${refreshResponse.accessToken}`;
        }

        return axiosClient(originalRequest);

    }
    catch (refreshError) {

        tokenService.clear();

        window.location.href = "/login";

        return Promise.reject(refreshError);
    }
});

export default axiosClient;