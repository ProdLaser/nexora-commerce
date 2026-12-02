-- CreateTable
CREATE TABLE "Category" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Product" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "categoryId" INTEGER NOT NULL,
    "price" INTEGER NOT NULL,
    "originalPrice" INTEGER,
    "rating" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "color" TEXT NOT NULL,
    "visual" TEXT NOT NULL,
    "label" TEXT,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "description" TEXT NOT NULL,
    "specs" JSONB NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id"),

    CONSTRAINT "Product_price_check"
        CHECK ("price" >= 0),

    CONSTRAINT "Product_stock_check"
        CHECK ("stock" >= 0),

    CONSTRAINT "Product_rating_check"
        CHECK ("rating" >= 0 AND "rating" <= 5),

    CONSTRAINT "Product_originalPrice_check"
        CHECK ("originalPrice" IS NULL OR "originalPrice" >= "price"),

    CONSTRAINT "Product_specs_check"
        CHECK (jsonb_typeof("specs") = 'object')
);

-- CreateIndex
CREATE UNIQUE INDEX "Category_name_key"
ON "Category"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Category_slug_key"
ON "Category"("slug");

-- CreateIndex
CREATE INDEX "Product_categoryId_idx"
ON "Product"("categoryId");

-- CreateIndex
CREATE INDEX "Product_price_idx"
ON "Product"("price");

-- CreateIndex
CREATE INDEX "Product_brand_idx"
ON "Product"("brand");

-- CreateIndex
CREATE INDEX "Product_isActive_createdAt_idx"
ON "Product"("isActive", "createdAt");

-- AddForeignKey
ALTER TABLE "Product"
ADD CONSTRAINT "Product_categoryId_fkey"
FOREIGN KEY ("categoryId")
REFERENCES "Category"("id")
ON DELETE RESTRICT
ON UPDATE CASCADE;