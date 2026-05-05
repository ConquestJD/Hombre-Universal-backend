import { OnModuleInit } from '@nestjs/common';
export declare class UploadsService implements OnModuleInit {
    private readonly root;
    readonly coversDir: string;
    readonly librettosDir: string;
    onModuleInit(): void;
    buildPublicUrl(subdir: 'covers' | 'librettos', filename: string): string;
    assertImageMime(mimetype: string): void;
    assertPdfMime(mimetype: string): void;
}
