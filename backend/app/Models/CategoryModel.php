<?php

namespace App\Models;

use CodeIgniter\Model;

class CategoryModel extends Model
{
    protected $table            = 'categories';
    protected $primaryKey       = 'id';
    protected $returnType       = 'array';
    protected $useAutoIncrement = true;
    protected $allowedFields    = [
        'name',
        'description',
        'image',
        'subcategories',
        'created_at',
    ];

    protected array $casts = [
        'subcategories' => 'json',
    ];
}

