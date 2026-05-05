import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient, PublicationType, PublicationStatus, CommentStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is not set. Copy .env.example to .env and configure your database URL.');
}

const pool = new Pool({ connectionString });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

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
      type: PublicationType.ARTICLE,
      excerpt:
        'Una reflexión breve sobre cómo la cultura cotidiana moldea nuestra comprensión del ser humano.',
      content:
        'El texto completo del artículo iría aquí. Nicanor Huaman Naula invita a repensar las coordenadas morales de la vida pública y la interioridad.\n\n' +
        '(Contenido de ejemplo generado por el seed.)',
      category: 'Filosofía',
      status: PublicationStatus.PUBLISHED,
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
      type: PublicationType.ESSAY,
      excerpt:
        'Un ensayo que articula desarrollo personal, responsabilidad y horizonte trascendente.',
      content:
        'Cuerpo del ensayo: párrafos argumentativos, citas y conclusiones abiertas al lector.\n\n' +
        '(Contenido de ejemplo generado por el seed.)',
      category: 'Desarrollo humano',
      status: PublicationStatus.PUBLISHED,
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
      type: PublicationType.LIBRETTO,
      excerpt: 'Colección breve en formato descargable; ideal para lectura offline.',
      content:
        'Descripción o extracto ampliado del libreto. El archivo PDF principal se enlaza en fileUrl.',
      category: 'Libretos',
      status: PublicationStatus.PUBLISHED,
      coverImageUrl: null,
      fileUrl: '/uploads/librettos/placeholder-libreto.pdf',
      fileName: 'libreto-muestra-vol-i.pdf',
      fileType: 'application/pdf',
      pageCount: 42,
    },
  });

  /** Alineado con el artículo id "3" del mock del frontend (Hombre Universal Angular). */
  const qhapaq = await prisma.publication.upsert({
    where: { slug: 'qhapaq-nan-qhapaq-kuna-ruta-sabiduria-andina' },
    update: { clientRef: '3' },
    create: {
      clientRef: '3',
      title: 'Qhapaq Ñan — Qhapaq Kuna',
      slug: 'qhapaq-nan-qhapaq-kuna-ruta-sabiduria-andina',
      type: PublicationType.ARTICLE,
      excerpt:
        'El Qhapaq Ñan como ruta de sabiduría andina (contenido resumido de ejemplo; sustituir por el cuerpo real si lo desea).',
      content:
        'Texto de ejemplo enlazado al mock del sitio. Puede reemplazar este contenido desde el panel admin o por migración.\n\n',
      category: 'Filosofía',
      status: PublicationStatus.PUBLISHED,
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
        status: CommentStatus.PENDING,
        userId: reader.id,
        publicationId: article.id,
      },
      {
        content: 'Comentario ya aprobado; gracias por compartir estas ideas.',
        status: CommentStatus.APPROVED,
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
