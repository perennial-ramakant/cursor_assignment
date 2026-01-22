<?php

namespace App\Models;

use CodeIgniter\Model;

class CartModel extends Model
{
    protected $table            = 'cart';
    protected $primaryKey       = 'id';
    protected $returnType       = 'array';
    protected $useAutoIncrement = true;
    protected $allowedFields    = [
        'user_id',
        'product_id',
        // 'product_data', // Removed - we fetch products from API, don't store product data
        'selected_size',
        'selected_color',
        'quantity',
        'created_at',
        'updated_at',
    ];

    protected array $casts = [
        // Don't cast product_data since we're not storing it anymore
        // 'product_data' => 'json',
    ];
}

