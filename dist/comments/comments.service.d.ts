import { CommentStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { QueryAdminCommentsDto } from './dto/query-admin-comments.dto';
export declare class CommentsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    resolvePublishedPublicationId(ref: string): Promise<string>;
    findApprovedForPublication(publicationRef: string): Promise<{
        user: {
            id: string;
            name: string;
        };
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: string;
        publicationId: string;
        status: import("@prisma/client").$Enums.CommentStatus;
    }[]>;
    create(userId: string, dto: CreateCommentDto): Promise<{
        user: {
            id: string;
            name: string;
        };
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: string;
        publicationId: string;
        status: import("@prisma/client").$Enums.CommentStatus;
    }>;
    findAllAdmin(query: QueryAdminCommentsDto): import("@prisma/client").Prisma.PrismaPromise<{
        user: {
            id: string;
            name: string;
            email: string;
            role: import("@prisma/client").$Enums.UserRole;
        };
        publication: {
            id: string;
            type: import("@prisma/client").$Enums.PublicationType;
            title: string;
            slug: string;
        };
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: string;
        publicationId: string;
        status: import("@prisma/client").$Enums.CommentStatus;
    }[]>;
    setStatus(id: string, status: CommentStatus): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: string;
        publicationId: string;
        status: import("@prisma/client").$Enums.CommentStatus;
        userId: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        deleted: boolean;
    }>;
}
