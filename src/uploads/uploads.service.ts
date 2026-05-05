import { mkdirSync } from 'fs';
import { join } from 'path';
import { BadRequestException, Injectable, OnModuleInit } from '@nestjs/common';

@Injectable()
export class UploadsService implements OnModuleInit {
  private readonly root = join(process.cwd(), 'uploads');
  readonly coversDir = join(this.root, 'covers');
  readonly librettosDir = join(this.root, 'librettos');

  onModuleInit() {
    for (const dir of [this.root, this.coversDir, this.librettosDir]) {
      mkdirSync(dir, { recursive: true });
    }
  }

  /**
   * Local disk path → public URL served under `/uploads` (see `main.ts`).
   * When moving to Cloudinary or Cloudflare R2, replace this to return the
   * provider URL and stop writing to disk here.
   */
  buildPublicUrl(subdir: 'covers' | 'librettos', filename: string): string {
    return `/uploads/${subdir}/${filename}`;
  }

  assertImageMime(mimetype: string) {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowed.includes(mimetype)) {
      throw new BadRequestException(
        `Invalid image type. Allowed: ${allowed.join(', ')}`,
      );
    }
  }

  assertPdfMime(mimetype: string) {
    const allowed = ['application/pdf'];
    if (!allowed.includes(mimetype)) {
      throw new BadRequestException('Only PDF uploads are allowed for librettos');
    }
  }
}
