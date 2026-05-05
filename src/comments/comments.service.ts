import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CommentStatus, PublicationStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { QueryAdminCommentsDto } from './dto/query-admin-comments.dto';
import { isUuidString } from './publication-ref.util';

const commentPublicSelect = {
  id: true,
  content: true,
  createdAt: true,
  updatedAt: true,
  status: true,
  publicationId: true,
  user: { select: { id: true, name: true } },
} as const;

@Injectable()
export class CommentsService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Resuelve referencia enviada por el cliente (UUID, slug o clientRef) al id real
   * de una publicación publicada.
   */
  async resolvePublishedPublicationId(ref: string): Promise<string> {
    const trimmed = ref.trim();
    if (!trimmed) {
      throw new NotFoundException('Publication not found');
    }

    if (isUuidString(trimmed)) {
      const byId = await this.prisma.publication.findFirst({
        where: { id: trimmed, status: PublicationStatus.PUBLISHED },
        select: { id: true },
      });
      if (byId) return byId.id;
    }

    const bySlug = await this.prisma.publication.findFirst({
      where: { slug: trimmed, status: PublicationStatus.PUBLISHED },
      select: { id: true },
    });
    if (bySlug) return bySlug.id;

    const byClientRef = await this.prisma.publication.findFirst({
      where: { clientRef: trimmed, status: PublicationStatus.PUBLISHED },
      select: { id: true },
    });
    if (byClientRef) return byClientRef.id;

    throw new NotFoundException('Publication not found');
  }

  async findApprovedForPublication(publicationRef: string) {
    const publicationId = await this.resolvePublishedPublicationId(publicationRef);

    return this.prisma.comment.findMany({
      where: { publicationId, status: CommentStatus.APPROVED },
      orderBy: { createdAt: 'desc' },
      select: commentPublicSelect,
    });
  }

  async create(userId: string, dto: CreateCommentDto) {
    const publicationId = await this.resolvePublishedPublicationId(dto.publicationId);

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
        publicationId,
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
