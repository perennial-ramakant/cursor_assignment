<?php

namespace App\Controllers\Api;

use App\Models\StatusCheckModel;
use DateTimeImmutable;

class StatusController extends BaseApiController
{
    public function root()
    {
        return $this->respondSuccess(['message' => 'Navya Clothingo API is live']);
    }

    public function create()
    {
        $payload = $this->request->getJSON(true) ?? [];
        $clientName = trim((string) ($payload['client_name'] ?? $payload['clientName'] ?? ''));
        if ($clientName === '') {
            return $this->respondError('client_name is required', 422);
        }

        $model = model(StatusCheckModel::class);
        $id = $model->insert([
            'client_name' => $clientName,
            'timestamp'   => (new DateTimeImmutable())->format('Y-m-d H:i:s'),
        ]);

        return $this->respondSuccess([
            'id'          => $id,
            'client_name' => $clientName,
            'timestamp'   => $model->find($id)['timestamp'] ?? null,
        ], 201);
    }

    public function index()
    {
        $model = model(StatusCheckModel::class);
        $rows = $model->orderBy('timestamp', 'DESC')->findAll(1000);

        return $this->respondSuccess($rows);
    }
}

