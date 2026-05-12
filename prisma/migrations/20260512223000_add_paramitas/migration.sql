-- CreateTable
CREATE TABLE "paramitas" (
    "id" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "attribution" TEXT,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "published_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "paramitas_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "paramitas_published_sort_order_idx" ON "paramitas"("published", "sort_order");
