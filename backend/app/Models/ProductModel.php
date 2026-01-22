<?php

namespace App\Models;

use CodeIgniter\Model;

class ProductModel extends Model
{
    protected $table            = 'products';
    protected $primaryKey       = 'id';
    protected $returnType       = 'array';
    protected $useAutoIncrement = true;
    protected $allowedFields    = [
        'name',
        'price',
        'category',
        'subcategory',
        'description',
        'material',
        'sizes',
        'colors',
        'images',
        'featured',
        'in_stock',
        'created_at',
        'category_id',
    ];

    protected array $casts = [
        'sizes'  => 'json',
        'colors' => 'json',
        'images' => 'json',
    ];
}

