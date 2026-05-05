import { Prisma } from '@prisma/client';
export declare const userPublicSelect: {
    id: true;
    name: true;
    email: true;
    role: true;
    isActive: true;
    createdAt: true;
    updatedAt: true;
};
export type UserPublic = Prisma.UserGetPayload<{
    select: typeof userPublicSelect;
}>;
