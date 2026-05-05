"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadsService = void 0;
const fs_1 = require("fs");
const path_1 = require("path");
const common_1 = require("@nestjs/common");
let UploadsService = class UploadsService {
    root = (0, path_1.join)(process.cwd(), 'uploads');
    coversDir = (0, path_1.join)(this.root, 'covers');
    librettosDir = (0, path_1.join)(this.root, 'librettos');
    onModuleInit() {
        for (const dir of [this.root, this.coversDir, this.librettosDir]) {
            (0, fs_1.mkdirSync)(dir, { recursive: true });
        }
    }
    buildPublicUrl(subdir, filename) {
        return `/uploads/${subdir}/${filename}`;
    }
    assertImageMime(mimetype) {
        const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
        if (!allowed.includes(mimetype)) {
            throw new common_1.BadRequestException(`Invalid image type. Allowed: ${allowed.join(', ')}`);
        }
    }
    assertPdfMime(mimetype) {
        const allowed = ['application/pdf'];
        if (!allowed.includes(mimetype)) {
            throw new common_1.BadRequestException('Only PDF uploads are allowed for librettos');
        }
    }
};
exports.UploadsService = UploadsService;
exports.UploadsService = UploadsService = __decorate([
    (0, common_1.Injectable)()
], UploadsService);
//# sourceMappingURL=uploads.service.js.map