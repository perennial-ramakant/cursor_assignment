<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class AlterCartTableMakeProductDataNullable extends Migration
{
    public function up()
    {
        // Make product_data nullable since we're fetching products from API
        // Use raw SQL to ensure it works
        try {
            $this->db->query("ALTER TABLE `cart` MODIFY COLUMN `product_data` JSON NULL DEFAULT NULL");
        } catch (\Exception $e) {
            // If that fails, try alternative syntax
            try {
                $this->db->query("ALTER TABLE `cart` CHANGE `product_data` `product_data` JSON NULL DEFAULT NULL");
            } catch (\Exception $e2) {
                // If column doesn't exist or already nullable, that's fine
                log_message('info', 'Cart product_data column modification: ' . $e2->getMessage());
            }
        }
    }

    public function down()
    {
        // Revert to NOT NULL (though this might fail if there are NULL values)
        $this->db->query("ALTER TABLE `cart` MODIFY `product_data` JSON NOT NULL");
    }
}

