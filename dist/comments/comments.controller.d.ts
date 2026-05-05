import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { QueryAdminCommentsDto } from './dto/query-admin-comments.dto';
export declare class CommentsController {
    private readonly comments;
    constructor(comments: CommentsService);
    findPublicByPublication(publicationId: string): Promise<{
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
    create(user: {
        id: string;
    }, dto: CreateCommentDto): Promise<{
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
    listAdmin(query: QueryAdminCommentsDto): import("@prisma/client").Prisma.PrismaPromise<{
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
    approve(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: string;
        publicationId: string;
        status: import("@prisma/client").$Enums.CommentStatus;
        userId: string;
    }>;
    reject(id: string): Promise<{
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
