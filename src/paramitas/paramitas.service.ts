import { Injectable, NotFoundException } from '@nestjs/common';
import { Paramita } from '@prisma/client';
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

@Injectable()
export class ParamitasService {
  constructor(private readonly prisma: PrismaService) {}

  private toResponse(row: Paramita): ParamitaResponse {
    return {
      id: row.id,
      body: row.body,
      ...(row.attribution != null && row.attribution !== ''
        ? { attribution: row.attribution }
        : {}),
      sortOrder: row.sortOrder,
      published: row.published,
      ...(row.publishedAt
        ? { publishedAt: row.publishedAt.toISOString() }
        : {}),
      updatedAt: row.updatedAt.toISOString(),
    };
  }

  async findPublished(): Promise<ParamitaResponse[]> {
    const rows = await this.prisma.paramita.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: 'asc' }, { updatedAt: 'desc' }],
    });
    return rows.map((r) => this.toResponse(r));
  }

  async findAllAdmin(): Promise<ParamitaResponse[]> {
    const rows = await this.prisma.paramita.findMany({
      orderBy: [{ sortOrder: 'asc' }, { updatedAt: 'desc' }],
    });
    return rows.map((r) => this.toResponse(r));
  }

  async create(dto: CreateParamitaDto): Promise<ParamitaResponse> {
    const published = dto.published !== false;
    const now = new Date();
    const maxOrder = await this.prisma.paramita.aggregate({
      _max: { sortOrder: true },
    });
    const nextOrder =
      dto.sortOrder !== undefined && Number.isFinite(dto.sortOrder)
        ? dto.sortOrder
        : (maxOrder._max.sortOrder ?? -1) + 1;

    const row = await this.prisma.paramita.create({
      data: {
        body: dto.body.trim(),
        attribution:
          dto.attribution === null || dto.attribution === undefined
            ? null
            : dto.attribution.trim() || null,
        sortOrder: nextOrder,
        published,
        publishedAt: published ? now : null,
      },
    });
    return this.toResponse(row);
  }

  async update(id: string, dto: UpdateParamitaDto): Promise<ParamitaResponse> {
    const existing = await this.prisma.paramita.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Paramita not found');
    }

    const data: {
      body?: string;
      attribution?: string | null;
      sortOrder?: number;
      published?: boolean;
      publishedAt?: Date | null;
    } = {};

    if (dto.body !== undefined) {
      data.body = dto.body.trim();
    }
    if (dto.attribution !== undefined) {
      data.attribution =
        dto.attribution === null ? null : dto.attribution.trim() || null;
    }
    if (dto.sortOrder !== undefined) {
      data.sortOrder = dto.sortOrder;
    }
    if (dto.published !== undefined) {
      data.published = dto.published;
      if (dto.published && !existing.published) {
        data.publishedAt = new Date();
      }
      if (!dto.published) {
        data.publishedAt = existing.publishedAt;
      }
    }

    const row = await this.prisma.paramita.update({
      where: { id },
      data,
    });
    return this.toResponse(row);
  }

  async remove(id: string): Promise<void> {
    try {
      await this.prisma.paramita.delete({ where: { id } });
    } catch {
      throw new NotFoundException('Paramita not found');
    }
  }
}
