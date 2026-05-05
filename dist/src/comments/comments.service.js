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
exports.CommentsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const commentPublicSelect = {
    id: true,
    content: true,
    createdAt: true,
    updatedAt: true,
    user: { select: { id: true, name: true } },
};
let CommentsService = class CommentsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findApprovedForPublication(publicationId) {
        const publication = await this.prisma.publication.findUnique({
            where: { id: publicationId },
            select: { id: true },
        });
        if (!publication) {
            throw new common_1.NotFoundException('Publication not found');
        }
        return this.prisma.comment.findMany({
            where: { publicationId, status: client_1.CommentStatus.APPROVED },
            orderBy: { createdAt: 'desc' },
            select: commentPublicSelect,
        });
    }
    async create(userId, dto) {
        const publication = await this.prisma.publication.findUnique({
            where: { id: dto.publicationId },
        });
        if (!publication || publication.status !== client_1.PublicationStatus.PUBLISHED) {
            throw new common_1.NotFoundException('Publication not found or not published');
        }
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: { isActive: true, role: true },
        });
        if (!user?.isActive) {
            throw new common_1.ForbiddenException('Cannot comment with this account');
        }
        return this.prisma.comment.create({
            data: {
                content: dto.content.trim(),
                status: client_1.CommentStatus.PENDING,
                userId,
                publicationId: dto.publicationId,
            },
            select: {
                ...commentPublicSelect,
                status: true,
                publicationId: true,
            },
        });
    }
    findAllAdmin(query) {
        const where = {};
        if (query.status !== undefined) {
            where.status = query.status;
        }
        if (query.publicationId !== undefined) {
            where.publicationId = query.publicationId;
        }
        return this.prisma.comment.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            select: {
                id: true,
                content: true,
                status: true,
                createdAt: true,
                updatedAt: true,
                publicationId: true,
                user: { select: { id: true, name: true, email: true, role: true } },
                publication: { select: { id: true, title: true, slug: true, type: true } },
            },
        });
    }
    async setStatus(id, status) {
        try {
            return await this.prisma.comment.update({
                where: { id },
                data: { status },
                select: {
                    id: true,
                    content: true,
                    status: true,
                    publicationId: true,
                    userId: true,
                    createdAt: true,
                    updatedAt: true,
                },
            });
        }
        catch {
            throw new common_1.NotFoundException('Comment not found');
        }
    }
    async remove(id) {
        try {
            await this.prisma.comment.delete({ where: { id } });
        }
        catch {
            throw new common_1.NotFoundException('Comment not found');
        }
        return { id, deleted: true };
    }
};
exports.CommentsService = CommentsService;
exports.CommentsService = CommentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CommentsService);
//# sourceMappingURL=comments.service.js.map