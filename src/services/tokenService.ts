const ACCESS_TOKEN_KEY = "token";
const REFRESH_TOKEN_KEY = "refreshToken";
const USER_NAME_KEY = "userName";
const ROLE_KEY = "role";

export const tokenService = {
    getAccessToken: () =>
        localStorage.getItem(ACCESS_TOKEN_KEY),

    setAccessToken: (token: string) =>
        localStorage.setItem(ACCESS_TOKEN_KEY, token),

    removeAccessToken: () =>
        localStorage.removeItem(ACCESS_TOKEN_KEY),

    getRefreshToken: () =>
        localStorage.getItem(REFRESH_TOKEN_KEY),

    setRefreshToken: (token: string) =>
        localStorage.setItem(REFRESH_TOKEN_KEY, token),

    removeRefreshToken: () =>
        localStorage.removeItem(REFRESH_TOKEN_KEY),

    clear: () => {
        localStorage.removeItem(ACCESS_TOKEN_KEY);
        localStorage.removeItem(REFRESH_TOKEN_KEY);
        localStorage.removeItem(USER_NAME_KEY);
        localStorage.removeItem(ROLE_KEY);
    }
};