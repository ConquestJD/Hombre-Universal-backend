export declare class RegisterDto {
    name: string;
    email: string;
    password: string;
}
export declare class LoginDto {
    email: string;
    password: string;
}
export declare class AuthUserResponseDto {
    id: string;
    name: string;
    email: string;
    role: string;
}
export declare class LoginResponseDto {
    access_token: string;
    user: AuthUserResponseDto;
}
export declare class MeResponseDto {
    id: string;
    name: string;
    email: string;
    role: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
