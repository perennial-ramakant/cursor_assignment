<?php

namespace App\Models;

use CodeIgniter\Model;

class OrderModel extends Model
{
    protected $table            = 'orders';
    protected $primaryKey       = 'id';
    protected $returnType       = 'array';
    protected $useAutoIncrement = true;
    protected $allowedFields    = [
        'order_number',
        'customer_name',
        'email',
        'phone',
        'address',
        'city',
        'pincode',
        'items',
        'total',
        'status',
        'order_date',
        'delivery_date',
        'user_id',
        'created_at',
    ];

    protected array $casts = [
        'items' => 'json',
    ];
}

