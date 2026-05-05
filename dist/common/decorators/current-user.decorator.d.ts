import { UserRole } from '@prisma/client';
export type JwtUserPayload = {
    id: string;
    email: string;
    name: string;
    role: UserRole;
};
export declare const CurrentUser: (...dataOrPipes: unknown[]) => ParameterDecorator;
