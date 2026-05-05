import { PublicationStatus, PublicationType } from '@prisma/client';
export declare class QueryPublicationsDto {
    type?: PublicationType;
    category?: string;
    search?: string;
    status?: PublicationStatus;
    page?: number;
    limit?: number;
}
