<?php

namespace App\Models;

use CodeIgniter\Model;

class HomepageModel extends Model
{
    protected $table            = 'homepage_settings';
    protected $primaryKey       = 'id';
    protected $returnType       = 'array';
    protected $useAutoIncrement = true;
    protected $allowedFields    = [
        'hero_image',
        'hero_title_line1',
        'hero_title_line2',
        'hero_subtitle',
        'hero_badge_text',
        'statistic_number',
        'statistic_label',
        'updated_at',
    ];
}

