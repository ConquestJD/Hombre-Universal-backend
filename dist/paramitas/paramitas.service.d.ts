import { PrismaService } from '../prisma/prisma.service';
import { CreateParamitaDto } from './dto/create-paramita.dto';
import { UpdateParamitaDto } from './dto/update-paramita.dto';
export type ParamitaResponse = {
    id: string;
    body: string;
    attribution?: string;
    sortOrder: number;
    published: boolean;
    publishedAt?: string;
    updatedAt: string;
};
export declare class ParamitasService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private toResponse;
    findPublished(): Promise<ParamitaResponse[]>;
    findAllAdmin(): Promise<ParamitaResponse[]>;
    create(dto: CreateParamitaDto): Promise<ParamitaResponse>;
    update(id: string, dto: UpdateParamitaDto): Promise<ParamitaResponse>;
    remove(id: string): Promise<void>;
}
