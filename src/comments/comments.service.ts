import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CommentStatus, PublicationStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { QueryAdminCommentsDto } from './dto/query-admin-comments.dto';

const commentPublicSelect = {
  id: true,
  content: true,
  createdAt: true,
  updatedAt: true,
  user: { select: { id: true, name: true } },
} as const;

@Injectable()
export class CommentsService {
  constructor(private readonly prisma: PrismaService) {}

  async findApprovedForPublication(publicationId: string) {
    const publication = await this.prisma.publication.findUnique({
      where: { id: publicationId },
      select: { id: true },
    });
    if (!publication) {
      throw new NotFoundException('Publication not found');
    }

    return this.prisma.comment.findMany({
      where: { publicationId, status: CommentStatus.APPROVED },
      orderBy: { createdAt: 'desc' },
      select: commentPublicSelect,
    });
  }

  async create(userId: string, dto: CreateCommentDto) {
    const publication = await this.prisma.publication.findUnique({
      where: { id: dto.publicationId },
    });
    if (!publication || publication.status !== PublicationStatus.PUBLISHED) {
      throw new NotFoundException('Publication not found or not published');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { isActive: true, role: true },
    });
    if (!user?.isActive) {
      throw new ForbiddenException('Cannot comment with this account');
    }

    return this.prisma.comment.create({
      data: {
        content: dto.content.trim(),
        status: CommentStatus.PENDING,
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

  findAllAdmin(query: QueryAdminCommentsDto) {
    const where: {
      status?: CommentStatus;
      publicationId?: string;
    } = {};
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

  async setStatus(id: string, status: CommentStatus) {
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
    } catch {
      throw new NotFoundException('Comment not found');
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.comment.delete({ where: { id } });
    } catch {
      throw new NotFoundException('Comment not found');
    }
    return { id, deleted: true };
  }
}
