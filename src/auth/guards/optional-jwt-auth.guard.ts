import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { UserRole } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { JwtPayload } from '../strategies/jwt.strategy';
import { JwtUserPayload } from '../../common/decorators/current-user.decorator';

type RequestWithUser = Request & { user?: JwtUserPayload };

/**
 * If Authorization Bearer is present and valid, attaches `user` to the request.
 * Does not reject when missing or invalid token (treats as anonymous).
 */
@Injectable()
export class OptionalJwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<RequestWithUser>();
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
      return true;
    }
    const token = header.slice(7);
    try {
      const payload = await this.jwt.verifyAsync<JwtPayload>(token, {
        secret: this.config.getOrThrow<string>('JWT_SECRET'),
      });
      const row = await this.prisma.user.findUnique({
        where: { id: payload.sub },
        select: { id: true, email: true, name: true, role: true, isActive: true },
      });
      if (row && row.isActive) {
        req.user = {
          id: row.id,
          email: row.email,
          name: row.name,
          role: row.role as UserRole,
        };
      }
    } catch {
      /* anonymous */
    }
    return true;
  }
}
