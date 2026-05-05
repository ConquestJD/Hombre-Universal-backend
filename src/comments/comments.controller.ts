import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { CommentStatus, UserRole } from '@prisma/client';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { QueryAdminCommentsDto } from './dto/query-admin-comments.dto';

@ApiTags('comments')
@Controller('comments')
export class CommentsController {
  constructor(private readonly comments: CommentsService) {}

  @Get('publication/:publicationId')
  @ApiOperation({ summary: 'Approved comments for a publication (public)' })
  @ApiParam({
    name: 'publicationId',
    description: 'UUID de la publicación, su slug o su clientRef (clave corta, p. ej. del mock).',
  })
  findPublicByPublication(@Param('publicationId') publicationId: string) {
    return this.comments.findApprovedForPublication(publicationId);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Submit comment (authenticated; pending moderation)' })
  create(@CurrentUser() user: { id: string }, @Body() dto: CreateCommentDto) {
    return this.comments.create(user.id, dto);
  }

  @Get('admin')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'List all comments (admin)' })
  listAdmin(@Query() query: QueryAdminCommentsDto) {
    return this.comments.findAllAdmin(query);
  }

  @Patch(':id/approve')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Approve comment (admin)' })
  @ApiParam({ name: 'id', format: 'uuid' })
  approve(@Param('id', ParseUUIDPipe) id: string) {
    return this.comments.setStatus(id, CommentStatus.APPROVED);
  }

  @Patch(':id/reject')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Reject comment (admin)' })
  @ApiParam({ name: 'id', format: 'uuid' })
  reject(@Param('id', ParseUUIDPipe) id: string) {
    return this.comments.setStatus(id, CommentStatus.REJECTED);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Delete comment (admin)' })
  @ApiParam({ name: 'id', format: 'uuid' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.comments.remove(id);
  }
}
