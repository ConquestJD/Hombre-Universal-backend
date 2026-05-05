import { PublicationStatus, PublicationType } from '@prisma/client';
export declare class CreatePublicationDto {
    title: string;
    slug?: string;
    type: PublicationType;
    excerpt: string;
    content: string;
    coverImageUrl?: string;
    category?: string;
    status?: PublicationStatus;
    fileUrl?: string;
    fileName?: string;
    fileType?: string;
    pageCount?: number;
}
