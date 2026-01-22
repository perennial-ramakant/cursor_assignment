<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateCartTable extends Migration
{
    public function up()
    {
        // Cart table
        $this->forge->addField([
            'id'            => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'user_id'       => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true],
            'product_id'    => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true],
            'product_data'  => ['type' => 'JSON', 'null' => true],
            'selected_size' => ['type' => 'VARCHAR', 'constraint' => 50],
            'selected_color' => ['type' => 'VARCHAR', 'constraint' => 50],
            'quantity'      => ['type' => 'INT', 'constraint' => 11, 'default' => 1],
            'created_at'    => ['type' => 'DATETIME', 'null' => false],
            'updated_at'    => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('user_id');
        $this->forge->addKey(['user_id', 'product_id', 'selected_size', 'selected_color']);
        $this->forge->createTable('cart', true);
    }

    public function down()
    {
        $this->forge->dropTable('cart', true);
    }
}

