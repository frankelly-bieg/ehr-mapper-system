/*
  Warnings:

  - Added the required column `questionnaire_key` to the `questionnaires` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."questionnaires" ADD COLUMN     "hidden" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "questionnaire_key" TEXT NOT NULL;
