import { UploadsService } from './uploads.service';
export declare class UploadsController {
    private readonly uploads;
    constructor(uploads: UploadsService);
    uploadImage(file: Express.Multer.File): {
        url: string;
        originalName: string;
        mimeType: string;
        size: number;
    };
    uploadPdf(file: Express.Multer.File): {
        url: string;
        originalName: string;
        mimeType: string;
        size: number;
    };
}
