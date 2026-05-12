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
exports.ParamitasService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ParamitasService = class ParamitasService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    toResponse(row) {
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
    async findPublished() {
        const rows = await this.prisma.paramita.findMany({
            where: { published: true },
            orderBy: [{ sortOrder: 'asc' }, { updatedAt: 'desc' }],
        });
        return rows.map((r) => this.toResponse(r));
    }
    async findAllAdmin() {
        const rows = await this.prisma.paramita.findMany({
            orderBy: [{ sortOrder: 'asc' }, { updatedAt: 'desc' }],
        });
        return rows.map((r) => this.toResponse(r));
    }
    async create(dto) {
        const published = dto.published !== false;
        const now = new Date();
        const maxOrder = await this.prisma.paramita.aggregate({
            _max: { sortOrder: true },
        });
        const nextOrder = dto.sortOrder !== undefined && Number.isFinite(dto.sortOrder)
            ? dto.sortOrder
            : (maxOrder._max.sortOrder ?? -1) + 1;
        const row = await this.prisma.paramita.create({
            data: {
                body: dto.body.trim(),
                attribution: dto.attribution === null || dto.attribution === undefined
                    ? null
                    : dto.attribution.trim() || null,
                sortOrder: nextOrder,
                published,
                publishedAt: published ? now : null,
            },
        });
        return this.toResponse(row);
    }
    async update(id, dto) {
        const existing = await this.prisma.paramita.findUnique({ where: { id } });
        if (!existing) {
            throw new common_1.NotFoundException('Paramita not found');
        }
        const data = {};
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
    async remove(id) {
        try {
            await this.prisma.paramita.delete({ where: { id } });
        }
        catch {
            throw new common_1.NotFoundException('Paramita not found');
        }
    }
};
exports.ParamitasService = ParamitasService;
exports.ParamitasService = ParamitasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ParamitasService);
//# sourceMappingURL=paramitas.service.js.map