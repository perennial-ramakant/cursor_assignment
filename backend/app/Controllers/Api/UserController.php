<?php

namespace App\Controllers\Api;

use App\Models\UserModel;

class UserController extends BaseApiController
{
    public function index()
    {
        $users = model(UserModel::class)
            ->select(['id', 'name', 'email', 'role', 'phone', 'created_at'])
            ->orderBy('created_at', 'DESC')
            ->findAll();

        return $this->respondSuccess($users);
    }
}

