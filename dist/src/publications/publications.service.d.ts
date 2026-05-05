import { UserRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePublicationDto } from './dto/create-publication.dto';
import { QueryPublicationsDto } from './dto/query-publications.dto';
import { UpdatePublicationDto } from './dto/update-publication.dto';
export declare class PublicationsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(query: QueryPublicationsDto, requester?: {
        role: UserRole;
    }): Promise<{
        data: ({
            _count: {
                comments: number;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            clientRef: string | null;
            slug: string;
            title: string;
            type: import("@prisma/client").$Enums.PublicationType;
            excerpt: string;
            content: string;
            coverImageUrl: string | null;
            category: string | null;
            status: import("@prisma/client").$Enums.PublicationStatus;
            fileUrl: string | null;
            fileName: string | null;
            fileType: string | null;
            pageCount: number | null;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findPublishedBySlug(slug: string): Promise<{
        comments: {
            id: string;
            createdAt: Date;
            user: {
                id: string;
                name: string;
            };
            content: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        clientRef: string | null;
        slug: string;
        title: string;
        type: import("@prisma/client").$Enums.PublicationType;
        excerpt: string;
        content: string;
        coverImageUrl: string | null;
        category: string | null;
        status: import("@prisma/client").$Enums.PublicationStatus;
        fileUrl: string | null;
        fileName: string | null;
        fileType: string | null;
        pageCount: number | null;
    }>;
    create(dto: CreatePublicationDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        clientRef: string | null;
        slug: string;
        title: string;
        type: import("@prisma/client").$Enums.PublicationType;
        excerpt: string;
        content: string;
        coverImageUrl: string | null;
        category: string | null;
        status: import("@prisma/client").$Enums.PublicationStatus;
        fileUrl: string | null;
        fileName: string | null;
        fileType: string | null;
        pageCount: number | null;
    }>;
    update(id: string, dto: UpdatePublicationDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        clientRef: string | null;
        slug: string;
        title: string;
        type: import("@prisma/client").$Enums.PublicationType;
        excerpt: string;
        content: string;
        coverImageUrl: string | null;
        category: string | null;
        status: import("@prisma/client").$Enums.PublicationStatus;
        fileUrl: string | null;
        fileName: string | null;
        fileType: string | null;
        pageCount: number | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        deleted: boolean;
    }>;
    private ensureUniqueSlug;
}
