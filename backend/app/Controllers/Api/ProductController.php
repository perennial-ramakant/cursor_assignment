<?php

namespace App\Controllers\Api;

use App\Models\ProductModel;
use DateTimeImmutable;

class ProductController extends BaseApiController
{
    public function index()
    {
        $model = model(ProductModel::class);
        $builder = $model->builder();

        $category = $this->request->getGet('category');
        $subcategory = $this->request->getGet('subcategory');
        $featured = $this->request->getGet('featured');
        $minPrice = $this->request->getGet('minPrice');
        $maxPrice = $this->request->getGet('maxPrice');
        $search = $this->request->getGet('search');

        if ($category) {
            $builder->where('category', $category);
        }
        if ($subcategory) {
            $builder->where('subcategory', $subcategory);
        }
        if ($featured !== null) {
            $builder->where('featured', filter_var($featured, FILTER_VALIDATE_BOOLEAN) ? 1 : 0);
        }
        if ($minPrice !== null) {
            $builder->where('price >=', (float) $minPrice);
        }
        if ($maxPrice !== null) {
            $builder->where('price <=', (float) $maxPrice);
        }
        if ($search) {
            $builder->groupStart()
                ->like('name', $search)
                ->orLike('description', $search)
            ->groupEnd();
        }

        $builder->orderBy('created_at', 'DESC');
        $products = $builder->get()->getResultArray();

        return $this->respondSuccess(array_map([$this, 'transformProduct'], $products));
    }

    public function show(int $id)
    {
        $product = model(ProductModel::class)->find($id);
        if ($product === null) {
            return $this->respondError('Product not found', 404);
        }

        return $this->respondSuccess($this->transformProduct($product));
    }

    public function create()
    {
        $payload = $this->request->getJSON(true) ?? [];
        $required = ['name', 'price', 'category', 'subcategory', 'description', 'material', 'sizes', 'colors', 'images'];
        foreach ($required as $field) {
            if (! isset($payload[$field])) {
                return $this->respondError("{$field} is required", 422);
            }
        }

        $model = model(ProductModel::class);
        $data = [
            'name'        => $payload['name'],
            'price'       => (float) $payload['price'],
            'category'    => $payload['category'],
            'subcategory' => $payload['subcategory'],
            'description' => $payload['description'],
            'material'    => $payload['material'],
            'sizes'       => $payload['sizes'],
            'colors'      => $payload['colors'],
            'images'      => $payload['images'],
            'featured'    => (bool) ($payload['featured'] ?? false),
            'in_stock'    => (bool) ($payload['inStock'] ?? true),
            'created_at'  => (new DateTimeImmutable())->format('Y-m-d H:i:s'),
        ];

        $id = $model->insert($data);
        return $this->respondSuccess($this->transformProduct($model->find($id)), 201);
    }

    public function update(int $id)
    {
        $model = model(ProductModel::class);
        $product = $model->find($id);
        if ($product === null) {
            return $this->respondError('Product not found', 404);
        }

        $payload = $this->request->getJSON(true) ?? [];
        if (isset($payload['inStock'])) {
            $payload['in_stock'] = (bool) $payload['inStock'];
            unset($payload['inStock']);
        }

        $model->update($id, $payload);
        return $this->respondSuccess($this->transformProduct($model->find($id)));
    }

    public function delete(int $id)
    {
        $model = model(ProductModel::class);
        if (! $model->find($id)) {
            return $this->respondError('Product not found', 404);
        }

        $model->delete($id);
        return $this->respondMessage('Product deleted');
    }

    public function transformProduct(array $product): array
    {
        $product['inStock'] = (bool) ($product['in_stock'] ?? true);
        unset($product['in_stock']);
        $product['featured'] = (bool) ($product['featured'] ?? false);
        $product['id'] = (string) $product['id'];
        
        // Decode JSON strings to arrays if they're still strings
        if (isset($product['images']) && is_string($product['images'])) {
            $product['images'] = json_decode($product['images'], true) ?? [];
        }
        if (isset($product['sizes']) && is_string($product['sizes'])) {
            $product['sizes'] = json_decode($product['sizes'], true) ?? [];
        }
        if (isset($product['colors']) && is_string($product['colors'])) {
            $product['colors'] = json_decode($product['colors'], true) ?? [];
        }
        
        return $product;
    }
}

