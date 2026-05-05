import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  Prisma,
  PublicationStatus,
  PublicationType,
  UserRole,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePublicationDto } from './dto/create-publication.dto';
import { QueryPublicationsDto } from './dto/query-publications.dto';
import { UpdatePublicationDto } from './dto/update-publication.dto';
import { slugifyTitle } from './slug.util';

const publicationListInclude = {
  _count: { select: { comments: true } },
} satisfies Prisma.PublicationInclude;

const publicationDetailInclude = {
  comments: {
    where: { status: 'APPROVED' as const },
    orderBy: { createdAt: 'desc' as const },
    select: {
      id: true,
      content: true,
      createdAt: true,
      user: { select: { id: true, name: true } },
    },
  },
} satisfies Prisma.PublicationInclude;

@Injectable()
export class PublicationsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryPublicationsDto, requester?: { role: UserRole }) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const where: Prisma.PublicationWhereInput = {};

    const isAdmin = requester?.role === UserRole.ADMIN;
    if (!isAdmin) {
      where.status = PublicationStatus.PUBLISHED;
    } else if (query.status !== undefined) {
      where.status = query.status;
    }

    if (query.type) {
      where.type = query.type;
    }
    if (query.category?.trim()) {
      where.category = { equals: query.category.trim(), mode: 'insensitive' };
    }
    if (query.search?.trim()) {
      const s = query.search.trim();
      where.OR = [
        { title: { contains: s, mode: 'insensitive' } },
        { excerpt: { contains: s, mode: 'insensitive' } },
      ];
    }

    const [items, total] = await Promise.all([
      this.prisma.publication.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        include: publicationListInclude,
      }),
      this.prisma.publication.count({ where }),
    ]);

    return {
      data: items,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) || 0 },
    };
  }

  async findPublishedBySlug(slug: string) {
    const pub = await this.prisma.publication.findUnique({
      where: { slug },
      include: publicationDetailInclude,
    });
    if (!pub || pub.status !== PublicationStatus.PUBLISHED) {
      throw new NotFoundException('Publication not found');
    }
    return pub;
  }

  async create(dto: CreatePublicationDto) {
    const baseSlug = dto.slug?.trim() || slugifyTitle(dto.title);
    const slug = await this.ensureUniqueSlug(baseSlug);

    const type = dto.type;
    const fileFields =
      type === PublicationType.LIBRETTO
        ? {
            fileUrl: dto.fileUrl ?? null,
            fileName: dto.fileName ?? null,
            fileType: dto.fileType ?? null,
            pageCount: dto.pageCount ?? null,
          }
        : {
            fileUrl: null,
            fileName: null,
            fileType: null,
            pageCount: null,
          };

    return this.prisma.publication.create({
      data: {
        title: dto.title.trim(),
        slug,
        type,
        excerpt: dto.excerpt.trim(),
        content: dto.content,
        coverImageUrl: dto.coverImageUrl ?? null,
        category: dto.category?.trim() || null,
        status: dto.status ?? PublicationStatus.DRAFT,
        ...fileFields,
      },
    });
  }

  async update(id: string, dto: UpdatePublicationDto) {
    const existing = await this.prisma.publication.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Publication not found');
    }

    let slug = existing.slug;
    if (dto.slug?.trim()) {
      const candidate = dto.slug.trim().toLowerCase();
      if (candidate !== existing.slug) {
        slug = await this.ensureUniqueSlug(candidate, id);
      }
    }

    const nextType = dto.type ?? existing.type;
    const fileFields =
      nextType === PublicationType.LIBRETTO
        ? {
            fileUrl:
              dto.fileUrl !== undefined ? dto.fileUrl : (existing.fileUrl ?? null),
            fileName:
              dto.fileName !== undefined ? dto.fileName : (existing.fileName ?? null),
            fileType:
              dto.fileType !== undefined ? dto.fileType : (existing.fileType ?? null),
            pageCount:
              dto.pageCount !== undefined
                ? dto.pageCount
                : (existing.pageCount ?? null),
          }
        : {
            fileUrl: null,
            fileName: null,
            fileType: null,
            pageCount: null,
          };

    return this.prisma.publication.update({
      where: { id },
      data: {
        ...(dto.title !== undefined && { title: dto.title.trim() }),
        slug,
        ...(dto.type !== undefined && { type: dto.type }),
        ...(dto.excerpt !== undefined && { excerpt: dto.excerpt.trim() }),
        ...(dto.content !== undefined && { content: dto.content }),
        ...(dto.coverImageUrl !== undefined && {
          coverImageUrl: dto.coverImageUrl,
        }),
        ...(dto.category !== undefined && {
          category: dto.category?.trim() || null,
        }),
        ...(dto.status !== undefined && { status: dto.status }),
        ...fileFields,
      },
    });
  }

  async remove(id: string) {
    const existing = await this.prisma.publication.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Publication not found');
    }
    await this.prisma.publication.delete({ where: { id } });
    return { id, deleted: true };
  }

  private async ensureUniqueSlug(base: string, excludeId?: string): Promise<string> {
    const normalized = base.toLowerCase();
    let candidate = normalized;
    let n = 0;
    while (true) {
      const found = await this.prisma.publication.findUnique({
        where: { slug: candidate },
        select: { id: true },
      });
      if (!found || found.id === excludeId) {
        return candidate;
      }
      n += 1;
      candidate = `${normalized}-${n}`;
      if (n > 500) {
        throw new ConflictException('Could not allocate a unique slug');
      }
    }
  }
}
