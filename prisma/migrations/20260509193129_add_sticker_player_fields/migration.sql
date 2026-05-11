-- AlterTable
ALTER TABLE "Sticker" ADD COLUMN     "flagUrl" TEXT,
ADD COLUMN     "position" TEXT,
ADD COLUMN     "rating" INTEGER,
ADD COLUMN     "stats" JSONB,
ADD COLUMN     "teamBadgeUrl" TEXT;

-- CreateIndex
CREATE INDEX "Sticker_type_idx" ON "Sticker"("type");
