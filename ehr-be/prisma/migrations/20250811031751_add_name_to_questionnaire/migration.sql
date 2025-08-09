/*
  Warnings:

  - Added the required column `name` to the `questionnaires` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."questionnaires" ADD COLUMN     "name" TEXT NOT NULL;
