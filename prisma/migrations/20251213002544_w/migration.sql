/*
  Warnings:

  - You are about to drop the column `number` on the `User` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[to]` on the table `User` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `from` to the `Chat` table without a default value. This is not possible if the table is not empty.
  - Added the required column `to` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "User_number_key";

-- AlterTable
ALTER TABLE "Chat" ADD COLUMN     "from" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "number",
ADD COLUMN     "to" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "User_to_key" ON "User"("to");
