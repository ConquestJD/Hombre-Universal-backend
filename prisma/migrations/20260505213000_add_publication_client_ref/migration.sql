-- AlterTable
ALTER TABLE "publications" ADD COLUMN "client_ref" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "publications_client_ref_key" ON "publications"("client_ref");
