<?php

namespace App\Controllers\Api;

use App\Libraries\AuthContext;
use CodeIgniter\API\ResponseTrait;
use CodeIgniter\Controller;
use CodeIgniter\HTTP\ResponseInterface;

abstract class BaseApiController extends Controller
{
    use ResponseTrait;

    protected function respondSuccess($data = null, int $status = 200): ResponseInterface
    {
        return $this->respond([
            'success' => true,
            'data'    => $data,
        ], $status);
    }

    protected function respondMessage(string $message, int $status = 200, $data = null): ResponseInterface
    {
        return $this->respond([
            'success' => $status < 400,
            'message' => $message,
            'data'    => $data,
        ], $status);
    }

    protected function respondError(string $message, int $status = 400, $data = null): ResponseInterface
    {
        return $this->respondMessage($message, $status, $data);
    }

    protected function getAuthUser(): ?array
    {
        return AuthContext::user();
    }
}

