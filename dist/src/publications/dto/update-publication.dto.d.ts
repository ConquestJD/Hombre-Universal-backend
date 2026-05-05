import { PublicationStatus, PublicationType } from '@prisma/client';
export declare class UpdatePublicationDto {
    title?: string;
    slug?: string;
    type?: PublicationType;
    excerpt?: string;
    content?: string;
    coverImageUrl?: string;
    category?: string;
    status?: PublicationStatus;
    fileUrl?: string | null;
    fileName?: string | null;
    fileType?: string | null;
    pageCount?: number | null;
}
