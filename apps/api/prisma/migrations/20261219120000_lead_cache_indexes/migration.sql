-- AlterEnum
ALTER TYPE "LeadSource" ADD VALUE IF NOT EXISTS 'chat';

-- CreateIndex
CREATE INDEX IF NOT EXISTS "Lead_status_idx" ON "Lead"("status");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "Lead_scoreLabel_idx" ON "Lead"("scoreLabel");
