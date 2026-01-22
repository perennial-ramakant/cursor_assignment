<?php

namespace App\Controllers\Api;

use App\Libraries\JwtService;
use App\Models\UserModel;
use DateTimeImmutable;

class AuthController extends BaseApiController
{
    public function signup()
    {
        $payload = $this->request->getJSON(true) ?? [];
        $name = trim((string) ($payload['name'] ?? ''));
        $email = strtolower(trim((string) ($payload['email'] ?? '')));
        $password = (string) ($payload['password'] ?? '');
        $phone = isset($payload['phone']) ? trim((string) $payload['phone']) : null;

        if ($name === '' || $email === '' || $password === '') {
            return $this->respondError('Name, email and password are required', 422);
        }

        $userModel = model(UserModel::class);
        if ($userModel->where('email', $email)->first()) {
            return $this->respondError('Email already registered', 400);
        }

        $userId = $userModel->insert([
            'name'       => $name,
            'email'      => $email,
            'password'   => password_hash($password, PASSWORD_BCRYPT),
            'role'       => 'customer',
            'phone'      => $phone,
            'created_at' => (new DateTimeImmutable())->format('Y-m-d H:i:s'),
        ]);

        $token = JwtService::generate(['sub' => $email, 'role' => 'customer']);
        $user = $userModel->find($userId);
        unset($user['password']);

        return $this->respondSuccess([
            'token' => $token,
            'user'  => $user,
        ], 201);
    }

    public function login()
    {
        $payload = $this->request->getJSON(true) ?? [];
        $email = strtolower(trim((string) ($payload['email'] ?? '')));
        $password = (string) ($payload['password'] ?? '');

        if ($email === '' || $password === '') {
            return $this->respondError('Email and password are required', 422);
        }

        $userModel = model(UserModel::class);
        $user = $userModel->where('email', $email)->first();

        if ($user === null || ! password_verify($password, (string) $user['password'])) {
            return $this->respondError('Invalid email or password', 401);
        }

        $token = JwtService::generate([
            'sub'  => $email,
            'role' => $user['role'],
        ]);

        unset($user['password']);

        return $this->respondSuccess([
            'token' => $token,
            'user'  => $user,
        ]);
    }

    public function me()
    {
        $user = \App\Libraries\AuthContext::user();
        if ($user === null) {
            return $this->respondError('Not authenticated', 401);
        }

        unset($user['password']);
        return $this->respondSuccess($user);
    }
}

