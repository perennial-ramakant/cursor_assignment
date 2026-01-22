<?php

namespace App\Models;

use CodeIgniter\Model;

class StatusCheckModel extends Model
{
    protected $table            = 'status_checks';
    protected $primaryKey       = 'id';
    protected $returnType       = 'array';
    protected $useAutoIncrement = true;
    protected $allowedFields    = [
        'client_name',
        'timestamp',
    ];
}

