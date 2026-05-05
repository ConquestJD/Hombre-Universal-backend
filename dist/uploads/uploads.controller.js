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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadsController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const swagger_1 = require("@nestjs/swagger");
const client_1 = require("@prisma/client");
const multer_1 = require("multer");
const path_1 = require("path");
const crypto_1 = require("crypto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const uploads_service_1 = require("./uploads.service");
const imageUpload = (0, platform_express_1.FileInterceptor)('file', {
    storage: (0, multer_1.diskStorage)({
        destination: (_req, _file, cb) => {
            cb(null, (0, path_1.join)(process.cwd(), 'uploads', 'covers'));
        },
        filename: (_req, file, cb) => {
            const ext = (0, path_1.extname)(file.originalname) || '.bin';
            cb(null, `${(0, crypto_1.randomUUID)()}${ext}`);
        },
    }),
    limits: { fileSize: 5 * 1024 * 1024 },
});
const pdfUpload = (0, platform_express_1.FileInterceptor)('file', {
    storage: (0, multer_1.diskStorage)({
        destination: (_req, _file, cb) => {
            cb(null, (0, path_1.join)(process.cwd(), 'uploads', 'librettos'));
        },
        filename: (_req, _file, cb) => {
            cb(null, `${(0, crypto_1.randomUUID)()}.pdf`);
        },
    }),
    limits: { fileSize: 25 * 1024 * 1024 },
});
let UploadsController = class UploadsController {
    uploads;
    constructor(uploads) {
        this.uploads = uploads;
    }
    uploadImage(file) {
        if (!file) {
            throw new common_1.BadRequestException('File is required');
        }
        this.uploads.assertImageMime(file.mimetype);
        const url = this.uploads.buildPublicUrl('covers', file.filename);
        return {
            url,
            originalName: file.originalname,
            mimeType: file.mimetype,
            size: file.size,
        };
    }
    uploadPdf(file) {
        if (!file) {
            throw new common_1.BadRequestException('File is required');
        }
        this.uploads.assertPdfMime(file.mimetype);
        const url = this.uploads.buildPublicUrl('librettos', file.filename);
        return {
            url,
            originalName: file.originalname,
            mimeType: file.mimetype,
            size: file.size,
        };
    }
};
exports.UploadsController = UploadsController;
__decorate([
    (0, common_1.Post)('image'),
    (0, swagger_1.ApiOperation)({
        summary: 'Upload cover image (admin)',
        description: 'Stores file under `uploads/covers`. Replace disk persistence inside this flow when integrating Cloudinary or Cloudflare R2.',
    }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                file: { type: 'string', format: 'binary' },
            },
        },
    }),
    (0, common_1.UseInterceptors)(imageUpload),
    __param(0, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UploadsController.prototype, "uploadImage", null);
__decorate([
    (0, common_1.Post)('file'),
    (0, swagger_1.ApiOperation)({
        summary: 'Upload libretto PDF (admin)',
        description: 'Stores file under `uploads/librettos`. Swap the storage engine here for R2/S3; keep returning a public URL for Publication.fileUrl.',
    }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                file: { type: 'string', format: 'binary' },
            },
        },
    }),
    (0, common_1.UseInterceptors)(pdfUpload),
    __param(0, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UploadsController.prototype, "uploadPdf", null);
exports.UploadsController = UploadsController = __decorate([
    (0, swagger_1.ApiTags)('uploads'),
    (0, common_1.Controller)('uploads'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.UserRole.ADMIN),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    __metadata("design:paramtypes", [uploads_service_1.UploadsService])
], UploadsController);
//# sourceMappingURL=uploads.controller.js.map