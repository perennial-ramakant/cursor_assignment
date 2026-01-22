<?php

namespace App\Controllers\Api;

use App\Models\HomepageModel;
use DateTimeImmutable;

class HomepageController extends BaseApiController
{
    public function index()
    {
        $model = model(HomepageModel::class);
        $settings = $model->first();

        // If no settings exist, return default structure
        if (!$settings) {
            return $this->respondSuccess([
                'hero_image'            => 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&fit=crop&q=80',
                'hero_title_line1'      => 'Where Comfort',
                'hero_title_line2'      => 'Meets Confidence',
                'hero_subtitle'         => 'Discover premium clothing that combines timeless elegance with modern style. From elegant kurtas to trendy casuals.',
                'hero_badge_text'       => 'New Collection 2026',
                'statistic_number'      => '500+',
                'statistic_label'       => 'Premium Designs',
            ]);
        }

        return $this->respondSuccess($settings);
    }

    public function update()
    {
        $model = model(HomepageModel::class);
        $settings = $model->first();

        $payload = $this->request->getJSON(true) ?? [];

        // Build update data - only include fields that are actually provided
        $data = [
            'updated_at' => (new DateTimeImmutable())->format('Y-m-d H:i:s'),
        ];

        // Only update fields that are provided in the payload
        if (isset($payload['hero_image'])) {
            $data['hero_image'] = $payload['hero_image'];
        }
        if (isset($payload['hero_title_line1'])) {
            $data['hero_title_line1'] = $payload['hero_title_line1'];
        }
        if (isset($payload['hero_title_line2'])) {
            $data['hero_title_line2'] = $payload['hero_title_line2'];
        }
        if (isset($payload['hero_subtitle'])) {
            $data['hero_subtitle'] = $payload['hero_subtitle'];
        }
        if (isset($payload['hero_badge_text'])) {
            $data['hero_badge_text'] = $payload['hero_badge_text'];
        }
        if (isset($payload['statistic_number'])) {
            $data['statistic_number'] = $payload['statistic_number'];
        }
        if (isset($payload['statistic_label'])) {
            $data['statistic_label'] = $payload['statistic_label'];
        }

        if ($settings) {
            // Update only the provided fields, keeping existing values for others
            $model->update($settings['id'], $data);
            return $this->respondSuccess($model->find($settings['id']));
        } else {
            // If no settings exist, we need all fields to create new record
            // For partial data on new record, fill missing fields with defaults
            $defaultData = [
                'hero_image'            => $payload['hero_image'] ?? 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&fit=crop&q=80',
                'hero_title_line1'      => $payload['hero_title_line1'] ?? 'Where Comfort',
                'hero_title_line2'      => $payload['hero_title_line2'] ?? 'Meets Confidence',
                'hero_subtitle'         => $payload['hero_subtitle'] ?? 'Discover premium clothing that combines timeless elegance with modern style.',
                'hero_badge_text'       => $payload['hero_badge_text'] ?? 'New Collection 2026',
                'statistic_number'      => $payload['statistic_number'] ?? '500+',
                'statistic_label'       => $payload['statistic_label'] ?? 'Premium Designs',
                'updated_at'            => $data['updated_at'],
            ];
            $id = $model->insert($defaultData);
            return $this->respondSuccess($model->find($id), 201);
        }
    }
}

