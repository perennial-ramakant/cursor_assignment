-- Run this SQL directly on your production database to fix the cart.product_data column
-- This will make the column nullable so we can insert cart items without product_data

ALTER TABLE `cart` MODIFY COLUMN `product_data` JSON NULL DEFAULT NULL;

-- If the above doesn't work, try this alternative:
-- ALTER TABLE `cart` CHANGE `product_data` `product_data` JSON NULL DEFAULT NULL;

-- If that also fails due to constraints, drop and recreate:
-- ALTER TABLE `cart` DROP COLUMN `product_data`;
-- ALTER TABLE `cart` ADD COLUMN `product_data` JSON NULL DEFAULT NULL;

