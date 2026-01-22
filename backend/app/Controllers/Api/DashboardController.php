<?php

namespace App\Controllers\Api;

use App\Models\OrderModel;
use App\Models\ProductModel;
use App\Models\UserModel;

class DashboardController extends BaseApiController
{
    public function stats()
    {
        $userModel = model(UserModel::class);
        $productModel = model(ProductModel::class);
        $orderModel = model(OrderModel::class);

        $orders = $orderModel->findAll();
        $totals = [
            'totalUsers'      => $userModel->countAll(),
            'totalProducts'   => $productModel->countAll(),
            'totalOrders'     => count($orders),
            'totalRevenue'    => array_reduce($orders, static fn ($carry, $order) => $carry + (float) $order['total'], 0),
            'pendingOrders'   => count(array_filter($orders, static fn ($order) => $order['status'] === 'Pending')),
            'shippedOrders'   => count(array_filter($orders, static fn ($order) => $order['status'] === 'Shipped')),
            'deliveredOrders' => count(array_filter($orders, static fn ($order) => $order['status'] === 'Delivered')),
        ];

        return $this->respondSuccess($totals);
    }
}

