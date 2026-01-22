<?php

namespace App\Controllers\Api;

use App\Libraries\AuthContext;
use App\Models\OrderModel;
use DateTimeImmutable;

class OrderController extends BaseApiController
{
    private array $allowedStatuses = ['Pending', 'Shipped', 'Delivered'];

    public function create()
    {
        $payload = $this->request->getJSON(true) ?? [];
        $required = ['customerName', 'email', 'phone', 'address', 'city', 'pincode', 'items', 'total'];
        foreach ($required as $field) {
            if (! isset($payload[$field])) {
                return $this->respondError("{$field} is required", 422);
            }
        }

        $model = model(OrderModel::class);
        $orderNumber = $this->generateOrderNumber($model);
        $order = [
            'order_number'  => $orderNumber,
            'customer_name' => $payload['customerName'],
            'email'         => strtolower($payload['email']),
            'phone'         => $payload['phone'],
            'address'       => $payload['address'],
            'city'          => $payload['city'],
            'pincode'       => $payload['pincode'],
            'items'         => $payload['items'],
            'total'         => (float) $payload['total'],
            'status'        => 'Pending',
            'order_date'    => date('Y-m-d'),
            'delivery_date' => null,
            'user_id'       => isset($payload['userId']) ? (int) $payload['userId'] : null,
            'created_at'    => (new DateTimeImmutable())->format('Y-m-d H:i:s'),
        ];

        $id = $model->insert($order);

        return $this->respondSuccess($this->transformOrder($model->find($id)), 201);
    }

    public function index()
    {
        $orders = model(OrderModel::class)
            ->orderBy('created_at', 'DESC')
            ->findAll();

        return $this->respondSuccess(array_map([$this, 'transformOrder'], $orders));
    }

    public function show(string $orderNumber)
    {
        $order = model(OrderModel::class)->where('order_number', $orderNumber)->first();
        if ($order === null) {
            return $this->respondError('Order not found', 404);
        }

        return $this->respondSuccess($this->transformOrder($order));
    }

    public function updateStatus(string $orderNumber)
    {
        $payload = $this->request->getJSON(true) ?? [];
        $status = (string) ($payload['status'] ?? '');
        if (! in_array($status, $this->allowedStatuses, true)) {
            return $this->respondError('Invalid status', 422);
        }

        $model = model(OrderModel::class);
        $order = $model->where('order_number', $orderNumber)->first();
        if ($order === null) {
            return $this->respondError('Order not found', 404);
        }

        $update = ['status' => $status];
        if ($status === 'Delivered') {
            $update['delivery_date'] = date('Y-m-d');
        }

        $model->update($order['id'], $update);
        return $this->respondSuccess($this->transformOrder($model->find($order['id'])));
    }

    private function generateOrderNumber(OrderModel $model): string
    {
        $count = $model->countAllResults(false);
        return sprintf('ORD%03d', $count + 1);
    }

    public function myOrders()
    {
        $user = AuthContext::user();
        if ($user === null) {
            return $this->respondError('Not authenticated', 401);
        }

        $orders = model(OrderModel::class)
            ->where('user_id', $user['id'])
            ->orderBy('created_at', 'DESC')
            ->findAll();

        return $this->respondSuccess(array_map([$this, 'transformOrder'], $orders));
    }

    private function transformOrder(array $order): array
    {
        $order['id'] = $order['order_number'];
        $order['orderNumber'] = $order['order_number'];
        $order['customerName'] = $order['customer_name'];
        $order['userId'] = $order['user_id'];
        $order['orderDate'] = $order['order_date'];
        $order['deliveryDate'] = $order['delivery_date'];
        unset($order['order_number'], $order['customer_name'], $order['user_id'], $order['order_date'], $order['delivery_date']);

        return $order;
    }
}

