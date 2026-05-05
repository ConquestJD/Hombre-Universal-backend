"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const adapter_pg_1 = require("@prisma/adapter-pg");
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const pg_1 = require("pg");
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    throw new Error('DATABASE_URL is not set. Copy .env.example to .env and configure your database URL.');
}
const pool = new pg_1.Pool({ connectionString });
const prisma = new client_1.PrismaClient({ adapter: new adapter_pg_1.PrismaPg(pool) });
async function main() {
    const adminHash = await bcrypt.hash('Admin123456', 10);
    const readerHash = await bcrypt.hash('Lector123456', 10);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@hombreuniversal.com' },
        update: {},
        create: {
            name: 'Administrador',
            email: 'admin@hombreuniversal.com',
            passwordHash: adminHash,
            role: 'ADMIN',
            isActive: true,
        },
    });
    const reader = await prisma.user.upsert({
        where: { email: 'lector@hombreuniversal.com' },
        update: {},
        create: {
            name: 'Lector de ejemplo',
            email: 'lector@hombreuniversal.com',
            passwordHash: readerHash,
            role: 'READER',
            isActive: true,
        },
    });
    const article = await prisma.publication.upsert({
        where: { slug: 'cultura-y-sentido-en-tiempos-modernos' },
        update: { clientRef: '1' },
        create: {
            clientRef: '1',
            title: 'Cultura y sentido en tiempos modernos',
            slug: 'cultura-y-sentido-en-tiempos-modernos',
            type: client_1.PublicationType.ARTICLE,
            excerpt: 'Una reflexión breve sobre cómo la cultura cotidiana moldea nuestra comprensión del ser humano.',
            content: 'El texto completo del artículo iría aquí. Nicanor Huaman Naula invita a repensar las coordenadas morales de la vida pública y la interioridad.\n\n' +
                '(Contenido de ejemplo generado por el seed.)',
            category: 'Filosofía',
            status: client_1.PublicationStatus.PUBLISHED,
            coverImageUrl: null,
        },
    });
    const essay = await prisma.publication.upsert({
        where: { slug: 'ensayo-sobre-el-desarrollo-humano' },
        update: { clientRef: '2' },
        create: {
            clientRef: '2',
            title: 'Ensayo sobre el desarrollo humano',
            slug: 'ensayo-sobre-el-desarrollo-humano',
            type: client_1.PublicationType.ESSAY,
            excerpt: 'Un ensayo que articula desarrollo personal, responsabilidad y horizonte trascendente.',
            content: 'Cuerpo del ensayo: párrafos argumentativos, citas y conclusiones abiertas al lector.\n\n' +
                '(Contenido de ejemplo generado por el seed.)',
            category: 'Desarrollo humano',
            status: client_1.PublicationStatus.PUBLISHED,
            coverImageUrl: null,
        },
    });
    const libretto = await prisma.publication.upsert({
        where: { slug: 'libreto-muestra-vol-i' },
        update: { clientRef: 'lib-1' },
        create: {
            clientRef: 'lib-1',
            title: 'Libreto muestra — Vol. I',
            slug: 'libreto-muestra-vol-i',
            type: client_1.PublicationType.LIBRETTO,
            excerpt: 'Colección breve en formato descargable; ideal para lectura offline.',
            content: 'Descripción o extracto ampliado del libreto. El archivo PDF principal se enlaza en fileUrl.',
            category: 'Libretos',
            status: client_1.PublicationStatus.PUBLISHED,
            coverImageUrl: null,
            fileUrl: '/uploads/librettos/placeholder-libreto.pdf',
            fileName: 'libreto-muestra-vol-i.pdf',
            fileType: 'application/pdf',
            pageCount: 42,
        },
    });
    const qhapaq = await prisma.publication.upsert({
        where: { slug: 'qhapaq-nan-qhapaq-kuna-ruta-sabiduria-andina' },
        update: { clientRef: '3' },
        create: {
            clientRef: '3',
            title: 'Qhapaq Ñan — Qhapaq Kuna',
            slug: 'qhapaq-nan-qhapaq-kuna-ruta-sabiduria-andina',
            type: client_1.PublicationType.ARTICLE,
            excerpt: 'El Qhapaq Ñan como ruta de sabiduría andina (contenido resumido de ejemplo; sustituir por el cuerpo real si lo desea).',
            content: 'Texto de ejemplo enlazado al mock del sitio. Puede reemplazar este contenido desde el panel admin o por migración.\n\n',
            category: 'Filosofía',
            status: client_1.PublicationStatus.PUBLISHED,
            coverImageUrl: null,
        },
    });
    const seedPublicationIds = [article.id, essay.id, libretto.id, qhapaq.id];
    await prisma.comment.deleteMany({
        where: { publicationId: { in: seedPublicationIds }, userId: reader.id },
    });
    await prisma.comment.createMany({
        data: [
            {
                content: 'Comentario de ejemplo pendiente de moderación.',
                status: client_1.CommentStatus.PENDING,
                userId: reader.id,
                publicationId: article.id,
            },
            {
                content: 'Comentario ya aprobado; gracias por compartir estas ideas.',
                status: client_1.CommentStatus.APPROVED,
                userId: reader.id,
                publicationId: essay.id,
            },
        ],
    });
    console.log('Seed OK:', { admin: admin.email, reader: reader.email });
}
main()
    .then(async () => {
    await prisma.$disconnect();
    await pool.end();
})
    .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
});
//# sourceMappingURL=seed.js.map