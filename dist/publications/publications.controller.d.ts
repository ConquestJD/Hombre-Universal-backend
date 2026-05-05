import { Request } from 'express';
import { JwtUserPayload } from '../common/decorators/current-user.decorator';
import { CreatePublicationDto } from './dto/create-publication.dto';
import { QueryPublicationsDto } from './dto/query-publications.dto';
import { UpdatePublicationDto } from './dto/update-publication.dto';
import { PublicationsService } from './publications.service';
type RequestWithOptionalUser = Request & {
    user?: JwtUserPayload;
};
export declare class PublicationsController {
    private readonly publications;
    constructor(publications: PublicationsService);
    findAll(query: QueryPublicationsDto, req: RequestWithOptionalUser): Promise<{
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
    findBySlug(slug: string): Promise<{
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
}
export {};
