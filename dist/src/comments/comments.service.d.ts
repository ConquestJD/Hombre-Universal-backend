import { CommentStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { QueryAdminCommentsDto } from './dto/query-admin-comments.dto';
export declare class CommentsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    resolvePublishedPublicationId(ref: string): Promise<string>;
    findApprovedForPublication(publicationRef: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        user: {
            id: string;
            name: string;
        };
        content: string;
        status: import("@prisma/client").$Enums.CommentStatus;
        publicationId: string;
    }[]>;
    create(userId: string, dto: CreateCommentDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        user: {
            id: string;
            name: string;
        };
        content: string;
        status: import("@prisma/client").$Enums.CommentStatus;
        publicationId: string;
    }>;
    findAllAdmin(query: QueryAdminCommentsDto): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        user: {
            id: string;
            email: string;
            name: string;
            role: import("@prisma/client").$Enums.UserRole;
        };
        content: string;
        status: import("@prisma/client").$Enums.CommentStatus;
        publication: {
            id: string;
            slug: string;
            title: string;
            type: import("@prisma/client").$Enums.PublicationType;
        };
        publicationId: string;
    }[]>;
    setStatus(id: string, status: CommentStatus): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: string;
        status: import("@prisma/client").$Enums.CommentStatus;
        userId: string;
        publicationId: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        deleted: boolean;
    }>;
}
