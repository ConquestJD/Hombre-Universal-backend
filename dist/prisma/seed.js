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
const PLACEHOLDER_BODY = 'Resumen de ejemplo para la API. El texto íntegro está en el sitio Angular (mock-data) o puede importarse desde el panel admin.\n\n' +
    '(Contenido generado por el seed; alineado con slug y client_ref del frontend.)';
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
    await prisma.publication.deleteMany({
        where: {
            slug: {
                in: ['cultura-y-sentido-en-tiempos-modernos', 'ensayo-sobre-el-desarrollo-humano'],
            },
        },
    });
    const seedPublications = [
        {
            clientRef: '11',
            slug: 'perfil-del-investigador',
            title: 'Perfil del investigador',
            type: client_1.PublicationType.ARTICLE,
            excerpt: 'Hablar de un investigador científico es hablar de una de las actividades de mayor complejidad y exigencia racional para el ser humano: no solo verificar conocimientos, sino buscar nuevos.',
            category: 'Ciencia',
            coverImageUrl: 'https://www.casadelaliteratura.gob.pe/wp-content/uploads/2020/06/Biblioteca-intelectuales-charla-agosto-2018.jpg',
        },
        {
            clientRef: '12',
            slug: 'mas-alla-de-la-formacion-profesional-universitaria',
            title: 'Más allá de la formación profesional universitaria',
            type: client_1.PublicationType.ARTICLE,
            excerpt: 'La profesionalización no debería ser el fin principal de la universidad. Once propuestas para una formación que parta de los problemas sociales, practique la democracia, salga del claustro al campus y forme ciudadanos locales y mundiales.',
            category: 'Didáctica',
            coverImageUrl: 'https://www.plateamadrid.com/wp-content/uploads/2023/06/GUIA-COMPLETA-PARA-PLANIFICAR-UNA-GRADUACION-EN-MADRID-EN-GRUPOS-GRANDES-3.jpg',
        },
        {
            clientRef: '1',
            slug: 'hermeneutica-pictorica-van-gogh-gauguin-olivos',
            title: 'Hermenéutica pictórica',
            type: client_1.PublicationType.ARTICLE,
            excerpt: 'Van Gogh observaba los cuadros de Gauguin y Bernard sobre el Huerto de los Olivos para realizar una paráfrasis, una interpretación personal —una verdadera hermenéutica pictórica que va más allá de la contemplación de la obra.',
            category: 'Arte',
            coverImageUrl: '/articulos/van-gogh-olivos-cielo-amarillo-sol.png',
        },
        {
            clientRef: '2',
            slug: 'critica-investigacion-banalidad-del-mal-arendt',
            title: 'La necesidad de la crítica en la investigación para luchar contra la ignorancia y la incapacidad para pensar',
            type: client_1.PublicationType.ARTICLE,
            excerpt: 'A partir del estudio de Hannah Arendt sobre la banalidad del mal y el juicio a Adolf Eichmann, una reflexión sobre la incapacidad para pensar, los estereotipos institucionales y la necesidad del espíritu crítico.',
            category: 'Filosofía',
            coverImageUrl: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=1400&q=80&auto=format&fit=crop',
        },
        {
            clientRef: '3',
            slug: 'qhapaq-nan-qhapaq-kuna-ruta-sabiduria-andina',
            title: 'Qhapaq Ñan — Qhapaq Kuna',
            type: client_1.PublicationType.ARTICLE,
            excerpt: 'El Qhapaq Ñan, declarado Patrimonio Cultural Mundial por la UNESCO en 2014, es más que una red de caminos incas: puede ser el rastro filosófico y espiritual de los Qhapaq Kuna, los seres nobles y cabales de la civilización andina.',
            category: 'Filosofía',
            coverImageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400&q=80&auto=format&fit=crop',
        },
        {
            clientRef: '4',
            slug: 'relacion-maestro-discipulo-individuacion',
            title: 'Relación Maestro-Discípulo en el proceso de Individuación',
            type: client_1.PublicationType.ARTICLE,
            excerpt: 'Un análisis de la relación maestro-discípulo en el proceso de individuación del ser, entre la perspectiva junguiana del descubrimiento del sí mismo y la perspectiva simondoniana del individuo-medio en permanente devenir.',
            category: 'Didáctica',
            coverImageUrl: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=1400&q=80&auto=format&fit=crop',
        },
        {
            clientRef: '13',
            slug: 'el-maestre-sun-wu-kung-parte-i',
            title: 'El Maestre Sun (Parte I)',
            type: client_1.PublicationType.ESSAY,
            excerpt: 'Un personaje que siempre nos llamó poderosamente la atención fue el Maestre Sun Wu Kung: un errante, un ser libre, sin nacionalidad, sin religión, sin ideología, que con dos breves entrevistas dio sentido y dirección a la Misión Universal del Maestre Serge Raynaud de la Ferrière.',
            category: 'Filosofía',
            coverImageUrl: '/ensayos/maestre-sun-wu-kung.png',
        },
        {
            clientRef: 'lib-1',
            slug: 'libreto-muestra-vol-i',
            title: 'Libreto muestra — Vol. I',
            type: client_1.PublicationType.LIBRETTO,
            excerpt: 'Colección breve en formato descargable; ideal para lectura offline.',
            content: 'Descripción o extracto ampliado del libreto. El archivo PDF principal se enlaza en fileUrl.',
            category: 'Libretos',
            fileUrl: '/uploads/librettos/placeholder-libreto.pdf',
            fileName: 'libreto-muestra-vol-i.pdf',
            fileType: 'application/pdf',
            pageCount: 42,
        },
    ];
    const createdIds = [];
    for (const sp of seedPublications) {
        const row = await prisma.publication.upsert({
            where: { slug: sp.slug },
            update: {
                clientRef: sp.clientRef,
                title: sp.title,
                type: sp.type,
                excerpt: sp.excerpt,
                content: sp.content ?? PLACEHOLDER_BODY,
                category: sp.category,
                coverImageUrl: sp.coverImageUrl ?? null,
                fileUrl: sp.fileUrl ?? null,
                fileName: sp.fileName ?? null,
                fileType: sp.fileType ?? null,
                pageCount: sp.pageCount ?? null,
                status: client_1.PublicationStatus.PUBLISHED,
            },
            create: {
                clientRef: sp.clientRef,
                title: sp.title,
                slug: sp.slug,
                type: sp.type,
                excerpt: sp.excerpt,
                content: sp.content ?? PLACEHOLDER_BODY,
                category: sp.category,
                status: client_1.PublicationStatus.PUBLISHED,
                coverImageUrl: sp.coverImageUrl ?? null,
                fileUrl: sp.fileUrl ?? null,
                fileName: sp.fileName ?? null,
                fileType: sp.fileType ?? null,
                pageCount: sp.pageCount ?? null,
            },
        });
        createdIds.push(row.id);
    }
    await prisma.comment.deleteMany({
        where: { publicationId: { in: createdIds }, userId: reader.id },
    });
    const articlePerfil = await prisma.publication.findUniqueOrThrow({
        where: { slug: 'perfil-del-investigador' },
    });
    const essaySun = await prisma.publication.findUniqueOrThrow({
        where: { slug: 'el-maestre-sun-wu-kung-parte-i' },
    });
    await prisma.comment.createMany({
        data: [
            {
                content: 'Comentario de ejemplo pendiente de moderación.',
                status: client_1.CommentStatus.PENDING,
                userId: reader.id,
                publicationId: articlePerfil.id,
            },
            {
                content: 'Comentario ya aprobado; gracias por compartir estas ideas.',
                status: client_1.CommentStatus.APPROVED,
                userId: reader.id,
                publicationId: essaySun.id,
            },
        ],
    });
    console.log('Seed OK:', {
        admin: admin.email,
        reader: reader.email,
        publications: seedPublications.length,
    });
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