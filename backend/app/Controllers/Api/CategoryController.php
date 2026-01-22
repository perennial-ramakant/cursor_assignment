<?php

namespace App\Controllers\Api;

use App\Models\CategoryModel;
use DateTimeImmutable;

class CategoryController extends BaseApiController
{
    public function index()
    {
        $categories = model(CategoryModel::class)
            ->orderBy('created_at', 'DESC')
            ->findAll();

        return $this->respondSuccess(array_map([$this, 'transformCategory'], $categories));
    }

    public function create()
    {
        $payload = $this->request->getJSON(true) ?? [];
        $required = ['name', 'description', 'image', 'subcategories'];
        foreach ($required as $field) {
            if (! isset($payload[$field])) {
                return $this->respondError("{$field} is required", 422);
            }
        }

        $model = model(CategoryModel::class);
        $id = $model->insert([
            'name'          => $payload['name'],
            'description'   => $payload['description'],
            'image'         => $payload['image'],
            'subcategories' => $payload['subcategories'],
            'created_at'    => (new DateTimeImmutable())->format('Y-m-d H:i:s'),
        ]);

        return $this->respondSuccess($this->transformCategory($model->find($id)), 201);
    }

    public function update(int $id)
    {
        $model = model(CategoryModel::class);
        if (! $model->find($id)) {
            return $this->respondError('Category not found', 404);
        }

        $payload = $this->request->getJSON(true) ?? [];
        $model->update($id, $payload);

        return $this->respondSuccess($this->transformCategory($model->find($id)));
    }

    public function delete(int $id)
    {
        $model = model(CategoryModel::class);
        if (! $model->find($id)) {
            return $this->respondError('Category not found', 404);
        }

        $model->delete($id);
        return $this->respondMessage('Category deleted');
    }

    private function transformCategory(array $category): array
    {
        $category['id'] = (string) $category['id'];
        return $category;
    }
}

