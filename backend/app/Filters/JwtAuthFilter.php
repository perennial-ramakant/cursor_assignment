<?php

namespace App\Filters;

use App\Libraries\AuthContext;
use App\Libraries\JwtService;
use App\Models\UserModel;
use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use Exception;

class JwtAuthFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        $authHeader = $request->getHeaderLine('Authorization');

        if (! str_starts_with(strtolower($authHeader), 'bearer ')) {
            return service('response')
                ->setStatusCode(401)
                ->setJSON(['success' => false, 'message' => 'Authorization token missing']);
        }

        $token = trim(substr($authHeader, 7));

        try {
            $payload = JwtService::decode($token);
        } catch (Exception $exception) {
            return service('response')
                ->setStatusCode(401)
                ->setJSON(['success' => false, 'message' => $exception->getMessage()]);
        }

        $email = strtolower($payload['sub'] ?? '');
        if ($email === '') {
            return service('response')
                ->setStatusCode(401)
                ->setJSON(['success' => false, 'message' => 'Invalid token payload']);
        }

        $userModel = model(UserModel::class);
        $user = $userModel->where('email', $email)->first();
        if ($user === null) {
            return service('response')
                ->setStatusCode(401)
                ->setJSON(['success' => false, 'message' => 'User no longer exists']);
        }

        AuthContext::setUser($user);

        return null;
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        AuthContext::setUser(null);
    }
}

