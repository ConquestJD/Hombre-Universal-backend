"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PublicationsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const slug_util_1 = require("./slug.util");
const publicationListInclude = {
    _count: { select: { comments: true } },
};
const publicationDetailInclude = {
    comments: {
        where: { status: 'APPROVED' },
        orderBy: { createdAt: 'desc' },
        select: {
            id: true,
            content: true,
            createdAt: true,
            user: { select: { id: true, name: true } },
        },
    },
};
let PublicationsService = class PublicationsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(query, requester) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 10;
        const where = {};
        const isAdmin = requester?.role === client_1.UserRole.ADMIN;
        if (!isAdmin) {
            where.status = client_1.PublicationStatus.PUBLISHED;
        }
        else if (query.status !== undefined) {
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
    async findPublishedBySlug(slug) {
        const pub = await this.prisma.publication.findUnique({
            where: { slug },
            include: publicationDetailInclude,
        });
        if (!pub || pub.status !== client_1.PublicationStatus.PUBLISHED) {
            throw new common_1.NotFoundException('Publication not found');
        }
        return pub;
    }
    async create(dto) {
        const baseSlug = dto.slug?.trim() || (0, slug_util_1.slugifyTitle)(dto.title);
        const slug = await this.ensureUniqueSlug(baseSlug);
        const type = dto.type;
        const fileFields = type === client_1.PublicationType.LIBRETTO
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
                status: dto.status ?? client_1.PublicationStatus.DRAFT,
                ...fileFields,
            },
        });
    }
    async update(id, dto) {
        const existing = await this.prisma.publication.findUnique({ where: { id } });
        if (!existing) {
            throw new common_1.NotFoundException('Publication not found');
        }
        let slug = existing.slug;
        if (dto.slug?.trim()) {
            const candidate = dto.slug.trim().toLowerCase();
            if (candidate !== existing.slug) {
                slug = await this.ensureUniqueSlug(candidate, id);
            }
        }
        const nextType = dto.type ?? existing.type;
        const fileFields = nextType === client_1.PublicationType.LIBRETTO
            ? {
                fileUrl: dto.fileUrl !== undefined ? dto.fileUrl : (existing.fileUrl ?? null),
                fileName: dto.fileName !== undefined ? dto.fileName : (existing.fileName ?? null),
                fileType: dto.fileType !== undefined ? dto.fileType : (existing.fileType ?? null),
                pageCount: dto.pageCount !== undefined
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
    async remove(id) {
        const existing = await this.prisma.publication.findUnique({ where: { id } });
        if (!existing) {
            throw new common_1.NotFoundException('Publication not found');
        }
        await this.prisma.publication.delete({ where: { id } });
        return { id, deleted: true };
    }
    async ensureUniqueSlug(base, excludeId) {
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
                throw new common_1.ConflictException('Could not allocate a unique slug');
            }
        }
    }
};
exports.PublicationsService = PublicationsService;
exports.PublicationsService = PublicationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PublicationsService);
//# sourceMappingURL=publications.service.js.map