<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateHomepageSettingsTable extends Migration
{
    public function up()
    {
        // Homepage Settings table
        $this->forge->addField([
            'id'                    => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'hero_image'            => ['type' => 'VARCHAR', 'constraint' => 500, 'null' => true],
            'hero_title_line1'      => ['type' => 'VARCHAR', 'constraint' => 255, 'null' => true],
            'hero_title_line2'      => ['type' => 'VARCHAR', 'constraint' => 255, 'null' => true],
            'hero_subtitle'         => ['type' => 'TEXT', 'null' => true],
            'hero_badge_text'       => ['type' => 'VARCHAR', 'constraint' => 255, 'null' => true],
            'statistic_number'      => ['type' => 'VARCHAR', 'constraint' => 50, 'null' => true],
            'statistic_label'       => ['type' => 'VARCHAR', 'constraint' => 255, 'null' => true],
            'updated_at'            => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('homepage_settings', true);

        // Insert default values
        $now = date('Y-m-d H:i:s');
        $defaultData = [
            'hero_image'            => 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&fit=crop&q=80',
            'hero_title_line1'      => 'Where Comfort',
            'hero_title_line2'      => 'Meets Confidence',
            'hero_subtitle'         => 'Discover premium clothing that combines timeless elegance with modern style. From elegant kurtas to trendy casuals.',
            'hero_badge_text'       => 'New Collection 2026',
            'statistic_number'      => '500+',
            'statistic_label'       => 'Premium Designs',
            'updated_at'            => $now,
        ];
        $this->db->table('homepage_settings')->insert($defaultData);
    }

    public function down()
    {
        $this->forge->dropTable('homepage_settings', true);
    }
}

