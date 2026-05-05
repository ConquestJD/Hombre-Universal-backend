import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { Request } from 'express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { OptionalJwtAuthGuard } from '../auth/guards/optional-jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtUserPayload } from '../common/decorators/current-user.decorator';
import { CreatePublicationDto } from './dto/create-publication.dto';
import { QueryPublicationsDto } from './dto/query-publications.dto';
import { UpdatePublicationDto } from './dto/update-publication.dto';
import { PublicationsService } from './publications.service';

type RequestWithOptionalUser = Request & { user?: JwtUserPayload };

@ApiTags('publications')
@Controller('publications')
export class PublicationsController {
  constructor(private readonly publications: PublicationsService) {}

  @Get()
  @UseGuards(OptionalJwtAuthGuard)
  @ApiOperation({
    summary: 'List publications',
    description:
      'Public and readers see only PUBLISHED. Admin without `status` sees all; with `status`, filtered.',
  })
  findAll(@Query() query: QueryPublicationsDto, @Req() req: RequestWithOptionalUser) {
    return this.publications.findAll(query, req.user);
  }

  @Get(':slug')
  @ApiOperation({
    summary: 'Get one publication by slug (published only)',
    description: 'Includes approved comments and author display names.',
  })
  findBySlug(@Param('slug') slug: string) {
    return this.publications.findPublishedBySlug(slug);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Create publication (admin)' })
  create(@Body() dto: CreatePublicationDto) {
    return this.publications.create(dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Update publication (admin)' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdatePublicationDto) {
    return this.publications.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Delete publication (admin)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.publications.remove(id);
  }
}
