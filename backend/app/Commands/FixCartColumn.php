<?php

namespace App\Commands;

use CodeIgniter\CLI\BaseCommand;
use CodeIgniter\CLI\CLI;

class FixCartColumn extends BaseCommand
{
    protected $group       = 'Database';
    protected $name        = 'cart:fix-column';
    protected $description = 'Fix cart.product_data column to be nullable';

    public function run(array $params)
    {
        $db = \Config\Database::connect();
        
        // Check if table exists
        if (!$db->tableExists('cart')) {
            CLI::write('Cart table does not exist. Please run migrations first.', 'red');
            return EXIT_ERROR;
        }
        
        try {
            CLI::write('Attempting to modify cart.product_data column...', 'yellow');
            $db->query("ALTER TABLE `cart` MODIFY COLUMN `product_data` JSON NULL DEFAULT NULL");
            CLI::write('Successfully modified cart.product_data to be nullable!', 'green');
            return EXIT_SUCCESS;
        } catch (\Exception $e) {
            $errorMsg = $e->getMessage();
            CLI::write('First attempt failed: ' . $errorMsg, 'red');
            
            // If error is about constraint, try to drop and recreate
            if (stripos($errorMsg, 'CONSTRAINT') !== false || stripos($errorMsg, 'constraint') !== false) {
                try {
                    CLI::write('Constraint issue detected. Trying to drop and recreate column...', 'yellow');
                    // Drop the column and recreate it as nullable
                    $db->query("ALTER TABLE `cart` DROP COLUMN `product_data`");
                    $db->query("ALTER TABLE `cart` ADD COLUMN `product_data` JSON NULL DEFAULT NULL");
                    CLI::write('Successfully recreated cart.product_data as nullable!', 'green');
                    return EXIT_SUCCESS;
                } catch (\Exception $e3) {
                    CLI::write('Drop/recreate also failed: ' . $e3->getMessage(), 'red');
                }
            }
            
            try {
                CLI::write('Trying alternative syntax...', 'yellow');
                $db->query("ALTER TABLE `cart` CHANGE `product_data` `product_data` JSON NULL DEFAULT NULL");
                CLI::write('Successfully modified cart.product_data using alternative syntax!', 'green');
                return EXIT_SUCCESS;
            } catch (\Exception $e2) {
                CLI::write('Alternative syntax also failed: ' . $e2->getMessage(), 'red');
                CLI::write('The column might already be nullable or there might be a different issue.', 'yellow');
                return EXIT_ERROR;
            }
        }
    }
}

