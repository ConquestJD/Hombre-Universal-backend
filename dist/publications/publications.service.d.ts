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
            type: import("@prisma/client").$Enums.PublicationType;
            title: string;
            content: string;
            status: import("@prisma/client").$Enums.PublicationStatus;
            clientRef: string | null;
            slug: string;
            excerpt: string;
            coverImageUrl: string | null;
            category: string | null;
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
            user: {
                id: string;
                name: string;
            };
            id: string;
            createdAt: Date;
            content: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: import("@prisma/client").$Enums.PublicationType;
        title: string;
        content: string;
        status: import("@prisma/client").$Enums.PublicationStatus;
        clientRef: string | null;
        slug: string;
        excerpt: string;
        coverImageUrl: string | null;
        category: string | null;
        fileUrl: string | null;
        fileName: string | null;
        fileType: string | null;
        pageCount: number | null;
    }>;
    create(dto: CreatePublicationDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: import("@prisma/client").$Enums.PublicationType;
        title: string;
        content: string;
        status: import("@prisma/client").$Enums.PublicationStatus;
        clientRef: string | null;
        slug: string;
        excerpt: string;
        coverImageUrl: string | null;
        category: string | null;
        fileUrl: string | null;
        fileName: string | null;
        fileType: string | null;
        pageCount: number | null;
    }>;
    update(id: string, dto: UpdatePublicationDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: import("@prisma/client").$Enums.PublicationType;
        title: string;
        content: string;
        status: import("@prisma/client").$Enums.PublicationStatus;
        clientRef: string | null;
        slug: string;
        excerpt: string;
        coverImageUrl: string | null;
        category: string | null;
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
