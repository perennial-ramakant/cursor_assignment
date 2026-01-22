<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateCoreTables extends Migration
{
    public function up()
    {
        // Users
        $this->forge->addField([
            'id'         => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'name'       => ['type' => 'VARCHAR', 'constraint' => 255],
            'email'      => ['type' => 'VARCHAR', 'constraint' => 255, 'unique' => true],
            'password'   => ['type' => 'VARCHAR', 'constraint' => 255],
            'role'       => ['type' => 'VARCHAR', 'constraint' => 50, 'default' => 'customer'],
            'phone'      => ['type' => 'VARCHAR', 'constraint' => 50, 'null' => true],
            'created_at' => ['type' => 'DATETIME', 'null' => false],
        ]);
        $this->forge->addKey('id', true);
        // Don't add separate key for email - 'unique' => true already creates an index
        $this->forge->createTable('users', true);

        // Categories
        $this->forge->addField([
            'id'            => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'name'          => ['type' => 'VARCHAR', 'constraint' => 255],
            'description'   => ['type' => 'TEXT'],
            'image'         => ['type' => 'VARCHAR', 'constraint' => 500],
            'subcategories' => ['type' => 'JSON'],
            'created_at'    => ['type' => 'DATETIME', 'null' => false],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('name');
        $this->forge->createTable('categories', true);

        // Products
        $this->forge->addField([
            'id'          => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'name'        => ['type' => 'VARCHAR', 'constraint' => 255],
            'price'       => ['type' => 'DECIMAL', 'constraint' => '10,2'],
            'category'    => ['type' => 'VARCHAR', 'constraint' => 255],
            'subcategory' => ['type' => 'VARCHAR', 'constraint' => 255],
            'description' => ['type' => 'TEXT'],
            'material'    => ['type' => 'VARCHAR', 'constraint' => 255],
            'sizes'       => ['type' => 'JSON'],
            'colors'      => ['type' => 'JSON'],
            'images'      => ['type' => 'JSON'],
            'featured'    => ['type' => 'TINYINT', 'constraint' => 1, 'default' => 0],
            'in_stock'    => ['type' => 'TINYINT', 'constraint' => 1, 'default' => 1],
            'created_at'  => ['type' => 'DATETIME', 'null' => false],
            'category_id' => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('category');
        $this->forge->addKey('subcategory');
        $this->forge->createTable('products', true);

        // Orders
        $this->forge->addField([
            'id'            => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'order_number'  => ['type' => 'VARCHAR', 'constraint' => 50],
            'customer_name' => ['type' => 'VARCHAR', 'constraint' => 255],
            'email'         => ['type' => 'VARCHAR', 'constraint' => 255],
            'phone'         => ['type' => 'VARCHAR', 'constraint' => 50],
            'address'       => ['type' => 'TEXT'],
            'city'          => ['type' => 'VARCHAR', 'constraint' => 255],
            'pincode'       => ['type' => 'VARCHAR', 'constraint' => 20],
            'items'         => ['type' => 'JSON'],
            'total'         => ['type' => 'DECIMAL', 'constraint' => '10,2'],
            'status'        => ['type' => 'ENUM', 'constraint' => ['Pending', 'Shipped', 'Delivered'], 'default' => 'Pending'],
            'order_date'    => ['type' => 'VARCHAR', 'constraint' => 50],
            'delivery_date' => ['type' => 'VARCHAR', 'constraint' => 50, 'null' => true],
            'user_id'       => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'null' => true],
            'created_at'    => ['type' => 'DATETIME', 'null' => false],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('order_number', false, true);
        $this->forge->createTable('orders', true);

        // Cart table is created in a separate migration (CreateCartTable)
        // to ensure product_data is nullable from the start

        // Newsletter
        $this->forge->addField([
            'id'             => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'email'          => ['type' => 'VARCHAR', 'constraint' => 255],
            'subscribed_date'=> ['type' => 'VARCHAR', 'constraint' => 50],
            'created_at'     => ['type' => 'DATETIME', 'null' => false],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('email');
        $this->forge->createTable('newsletter', true);

        // Contacts
        $this->forge->addField([
            'id'         => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'name'       => ['type' => 'VARCHAR', 'constraint' => 255],
            'email'      => ['type' => 'VARCHAR', 'constraint' => 255],
            'subject'    => ['type' => 'VARCHAR', 'constraint' => 255],
            'message'    => ['type' => 'TEXT'],
            'created_at' => ['type' => 'DATETIME', 'null' => false],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('contacts', true);

        // Status Checks
        $this->forge->addField([
            'id'          => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'client_name' => ['type' => 'VARCHAR', 'constraint' => 255],
            'timestamp'   => ['type' => 'DATETIME', 'null' => false],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('status_checks', true);
    }

    public function down()
    {
        $this->forge->dropTable('status_checks', true);
        $this->forge->dropTable('contacts', true);
        $this->forge->dropTable('newsletter', true);
        // Cart table is dropped in CreateCartTable migration
        $this->forge->dropTable('orders', true);
        $this->forge->dropTable('products', true);
        $this->forge->dropTable('categories', true);
        $this->forge->dropTable('users', true);
    }
}

