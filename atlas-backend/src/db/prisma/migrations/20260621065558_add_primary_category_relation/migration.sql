/*
  Warnings:

  - You are about to drop the `_CategoryToStartup` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_CategoryToStartup" DROP CONSTRAINT "_CategoryToStartup_A_fkey";

-- DropForeignKey
ALTER TABLE "_CategoryToStartup" DROP CONSTRAINT "_CategoryToStartup_B_fkey";

-- DropTable
DROP TABLE "_CategoryToStartup";

-- CreateTable
CREATE TABLE "_StartupCategories" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_StartupCategories_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_StartupCategories_B_index" ON "_StartupCategories"("B");

-- AddForeignKey
ALTER TABLE "Startup" ADD CONSTRAINT "Startup_primaryCategoryId_fkey" FOREIGN KEY ("primaryCategoryId") REFERENCES "Category"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_StartupCategories" ADD CONSTRAINT "_StartupCategories_A_fkey" FOREIGN KEY ("A") REFERENCES "Category"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_StartupCategories" ADD CONSTRAINT "_StartupCategories_B_fkey" FOREIGN KEY ("B") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;
