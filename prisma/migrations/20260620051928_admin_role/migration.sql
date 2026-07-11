/*
  Warnings:

  - Added the required column `role` to the `admin` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Role" AS ENUM ('admin', 'manager');

-- AlterTable
ALTER TABLE "admin" ADD COLUMN     "role" "Role" NOT NULL;
