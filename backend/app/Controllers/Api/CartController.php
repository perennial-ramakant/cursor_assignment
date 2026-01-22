<?php

namespace App\Controllers\Api;

use App\Libraries\AuthContext;
use App\Models\CartModel;
use App\Models\ProductModel;
use DateTimeImmutable;

class CartController extends BaseApiController
{
    public function index()
    {
        try {
            $user = AuthContext::user();
            if ($user === null) {
                return $this->respondError('Not authenticated', 401);
            }

            $cartModel = model(CartModel::class);
            $productModel = model(ProductModel::class);
            $cartItems = $cartModel->where('user_id', $user['id'])->findAll();

            // Fetch products for each cart item and transform
            $transformed = [];
            $productController = new ProductController();
            
            foreach ($cartItems as $item) {
                // Fetch product from database using product_id
                $product = $productModel->find($item['product_id']);
                
                if ($product === null) {
                    // Product not found, skip this cart item (or you could delete it)
                    continue;
                }

                // Transform product using ProductController's transform method
                $transformedProduct = $productController->transformProduct($product);

                // Merge cart item data with product data
                $transformed[] = array_merge($transformedProduct, [
                    'cartId' => (string) $item['id'],
                    'selectedSize' => $item['selected_size'] ?? '',
                    'selectedColor' => $item['selected_color'] ?? '',
                    'quantity' => (int) ($item['quantity'] ?? 1),
                ]);
            }

            return $this->respondSuccess($transformed);
        } catch (\Exception $e) {
            log_message('error', 'CartController::index error: ' . $e->getMessage());
            return $this->respondError('Failed to load cart: ' . $e->getMessage(), 500);
        }
    }

    public function create()
    {
        try {
            $user = AuthContext::user();
            if ($user === null) {
                return $this->respondError('Not authenticated', 401);
            }

            $payload = $this->request->getJSON(true) ?? [];
            $required = ['productId', 'selectedSize', 'selectedColor', 'quantity'];
            
            foreach ($required as $field) {
                if (!isset($payload[$field])) {
                    return $this->respondError("{$field} is required", 422);
                }
            }

            // Verify product exists
            $productModel = model(ProductModel::class);
            $product = $productModel->find($payload['productId']);
            if ($product === null) {
                return $this->respondError('Product not found', 404);
            }

            $cartModel = model(CartModel::class);
            
            // Check if item already exists in cart
            $existing = $cartModel
                ->where('user_id', $user['id'])
                ->where('product_id', $payload['productId'])
                ->where('selected_size', $payload['selectedSize'])
                ->where('selected_color', $payload['selectedColor'])
                ->first();

            $now = (new DateTimeImmutable())->format('Y-m-d H:i:s');

            if ($existing) {
                // Update quantity
                $cartModel->update($existing['id'], [
                    'quantity' => (int) $existing['quantity'] + (int) $payload['quantity'],
                    'updated_at' => $now,
                ]);
                $cartItem = $cartModel->find($existing['id']);
            } else {
                // Create new cart item (no product_data stored - fetch from API instead)
                // Don't include product_data in insert - let it default to NULL
                $cartId = $cartModel->insert([
                    'user_id' => $user['id'],
                    'product_id' => $payload['productId'],
                    'selected_size' => $payload['selectedSize'],
                    'selected_color' => $payload['selectedColor'],
                    'quantity' => (int) $payload['quantity'],
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
                $cartItem = $cartModel->find($cartId);
            }

            // Fetch fresh product data
            $product = $productModel->find($cartItem['product_id']);
            $productController = new ProductController();
            $transformedProduct = $productController->transformProduct($product);

            // Merge with cart item data
            $transformed = array_merge($transformedProduct, [
                'cartId' => (string) $cartItem['id'],
                'selectedSize' => $cartItem['selected_size'],
                'selectedColor' => $cartItem['selected_color'],
                'quantity' => (int) $cartItem['quantity'],
            ]);

            return $this->respondSuccess($transformed, 201);
        } catch (\Exception $e) {
            log_message('error', 'CartController::create error: ' . $e->getMessage());
            return $this->respondError('Failed to add item to cart: ' . $e->getMessage(), 500);
        }
    }

    public function update(string $cartId)
    {
        $user = AuthContext::user();
        if ($user === null) {
            return $this->respondError('Not authenticated', 401);
        }

        $payload = $this->request->getJSON(true) ?? [];
        if (!isset($payload['quantity'])) {
            return $this->respondError('quantity is required', 422);
        }

        $model = model(CartModel::class);
        $cartItem = $model->where('id', $cartId)->where('user_id', $user['id'])->first();

        if ($cartItem === null) {
            return $this->respondError('Cart item not found', 404);
        }

        if ((int) $payload['quantity'] <= 0) {
            // Delete if quantity is 0 or less
            $model->delete($cartId);
            return $this->respondSuccess(['message' => 'Cart item removed']);
        }

        $cartModel->update($cartId, [
            'quantity' => (int) $payload['quantity'],
            'updated_at' => (new DateTimeImmutable())->format('Y-m-d H:i:s'),
        ]);

        $updated = $cartModel->find($cartId);
        
        // Fetch fresh product data
        $productModel = model(ProductModel::class);
        $product = $productModel->find($updated['product_id']);
        if ($product === null) {
            return $this->respondError('Product not found', 404);
        }

        $productController = new ProductController();
        $transformedProduct = $productController->transformProduct($product);

        // Merge with cart item data
        $transformed = array_merge($transformedProduct, [
            'cartId' => (string) $updated['id'],
            'selectedSize' => $updated['selected_size'],
            'selectedColor' => $updated['selected_color'],
            'quantity' => (int) $updated['quantity'],
        ]);

        return $this->respondSuccess($transformed);
    }

    public function delete(string $cartId)
    {
        $user = AuthContext::user();
        if ($user === null) {
            return $this->respondError('Not authenticated', 401);
        }

        $model = model(CartModel::class);
        $cartItem = $model->where('id', $cartId)->where('user_id', $user['id'])->first();

        if ($cartItem === null) {
            return $this->respondError('Cart item not found', 404);
        }

        $model->delete($cartId);
        return $this->respondSuccess(['message' => 'Cart item removed']);
    }

    public function clear()
    {
        $user = AuthContext::user();
        if ($user === null) {
            return $this->respondError('Not authenticated', 401);
        }

        $model = model(CartModel::class);
        $model->where('user_id', $user['id'])->delete();

        return $this->respondSuccess(['message' => 'Cart cleared']);
    }
}

