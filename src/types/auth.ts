export interface LoginRequest{
    email: string;
    password: string;
}

export interface LoginResponse{
    message: string;
    token:string;
    refreshToken: string;
    refreshTokenExpiry: string;
    userId: number;
    email: string;
    name:string;
    role: string;
}

export interface RefreshTokenRequest {
    refreshToken: string;
}

export interface RefreshTokenResponse {
    accessToken: string;
    refreshToken: string;
    refreshTokenExpiry: string;
}