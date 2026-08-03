import type { User } from "../payloads/user.interface";

export interface AuthResponse {
    user: User;
    token: string;
    message: string;
    authStatus: string;
}