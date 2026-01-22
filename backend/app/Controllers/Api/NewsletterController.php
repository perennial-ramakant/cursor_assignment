<?php

namespace App\Controllers\Api;

use App\Models\NewsletterModel;
use DateTimeImmutable;

class NewsletterController extends BaseApiController
{
    public function subscribe()
    {
        $payload = $this->request->getJSON(true) ?? [];
        $email = strtolower(trim((string) ($payload['email'] ?? '')));
        if ($email === '') {
            return $this->respondError('Email is required', 422);
        }

        $model = model(NewsletterModel::class);
        if ($model->where('email', $email)->first()) {
            return $this->respondError('Email already subscribed', 400);
        }

        $id = $model->insert([
            'email'           => $email,
            'subscribed_date' => date('Y-m-d'),
            'created_at'      => (new DateTimeImmutable())->format('Y-m-d H:i:s'),
        ]);

        $subscriber = $model->find($id);
        $subscriber['id'] = (string) $subscriber['id'];

        return $this->respondSuccess([
            'message' => 'Subscribed successfully',
            'data'    => $subscriber,
        ], 201);
    }

    public function index()
    {
        $rows = model(NewsletterModel::class)
            ->orderBy('created_at', 'DESC')
            ->findAll();

        foreach ($rows as &$row) {
            $row['id'] = (string) $row['id'];
        }

        return $this->respondSuccess($rows);
    }
}

