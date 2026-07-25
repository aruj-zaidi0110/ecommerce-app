export interface LoginRequest{
    email: string;
    password: string;
}

export interface LoginResponse{
    message: string;
    token:string;
    userId: number;
    email: string;
    name:string;
    role: string;
}