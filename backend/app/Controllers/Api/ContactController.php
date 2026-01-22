<?php

namespace App\Controllers\Api;

use App\Models\ContactModel;
use DateTimeImmutable;

class ContactController extends BaseApiController
{
    public function create()
    {
        $payload = $this->request->getJSON(true) ?? [];
        $required = ['name', 'email', 'subject', 'message'];

        foreach ($required as $field) {
            if (! isset($payload[$field]) || trim((string) $payload[$field]) === '') {
                return $this->respondError("{$field} is required", 422);
            }
        }

        model(ContactModel::class)->insert([
            'name'       => trim($payload['name']),
            'email'      => strtolower(trim($payload['email'])),
            'subject'    => trim($payload['subject']),
            'message'    => trim($payload['message']),
            'created_at' => (new DateTimeImmutable())->format('Y-m-d H:i:s'),
        ]);

        return $this->respondMessage('Message sent successfully');
    }
}

