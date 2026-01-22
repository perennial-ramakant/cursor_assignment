<?php

namespace App\Database\Seeds;

use App\Models\CategoryModel;
use App\Models\ContactModel;
use App\Models\NewsletterModel;
use App\Models\OrderModel;
use App\Models\ProductModel;
use App\Models\StatusCheckModel;
use App\Models\UserModel;
use CodeIgniter\Database\Seeder;

class InitialDataSeeder extends Seeder
{
    public function run()
    {
        $now = date('Y-m-d H:i:s');

        $categories = [
            [
                'name'          => "Women's Wear",
                'description'   => 'Elegant collection for modern women',
                'image'         => 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&h=800&fit=crop&q=80',
                'subcategories' => ['Kurtas', 'Short Kurtis', 'Tops', 'Pants'],
                'created_at'    => $now,
            ],
            [
                'name'          => "Men's Wear",
                'description'   => 'Stylish outfits for every occasion',
                'image'         => 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop&q=80',
                'subcategories' => ['Shirts', 'T-Shirts', 'Jeans', 'Trousers'],
                'created_at'    => $now,
            ],
            [
                'name'          => "Kids' Wear",
                'description'   => 'Comfortable and playful designs',
                'image'         => 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&h=800&fit=crop&q=80',
                'subcategories' => ['Tops', 'Frocks', 'Bottoms'],
                'created_at'    => $now,
            ],
        ];

        $products = [
            [
                'name'        => 'Elegant Silk Kurta',
                'price'       => 2499,
                'category'    => "Women's Wear",
                'subcategory' => 'Kurtas',
                'description' => 'Beautiful silk kurta with intricate embroidery, perfect for festive occasions',
                'material'    => 'Pure Silk',
                'sizes'       => ['S', 'M', 'L', 'XL'],
                'colors'      => ['Maroon', 'Gold', 'Navy Blue'],
                'images'      => [
                    'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&h=800&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&h=800&fit=crop&q=80',
                ],
                'featured'   => 1,
                'in_stock'   => 1,
                'created_at' => $now,
            ],
            [
                'name'        => 'Cotton Printed Kurta',
                'price'       => 1299,
                'category'    => "Women's Wear",
                'subcategory' => 'Kurtas',
                'description' => 'Comfortable cotton kurta with vibrant prints, ideal for daily wear',
                'material'    => 'Cotton',
                'sizes'       => ['S', 'M', 'L', 'XL', 'XXL'],
                'colors'      => ['Pink', 'Yellow', 'Green'],
                'images'      => [
                    'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=800&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&h=800&fit=crop&q=80',
                ],
                'featured'   => 0,
                'in_stock'   => 1,
                'created_at' => $now,
            ],
            [
                'name'        => 'Designer Short Kurti',
                'price'       => 999,
                'category'    => "Women's Wear",
                'subcategory' => 'Short Kurtis',
                'description' => 'Trendy short kurti with modern cut, perfect for casual outings',
                'material'    => 'Rayon',
                'sizes'       => ['S', 'M', 'L', 'XL'],
                'colors'      => ['White', 'Black', 'Red'],
                'images'      => [
                    'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&h=800&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&h=800&fit=crop&q=80',
                ],
                'featured'   => 1,
                'in_stock'   => 1,
                'created_at' => $now,
            ],
            [
                'name'        => 'Formal Cotton Shirt',
                'price'       => 1299,
                'category'    => "Men's Wear",
                'subcategory' => 'Shirts',
                'description' => 'Premium cotton shirt for formal occasions',
                'material'    => 'Cotton',
                'sizes'       => ['S', 'M', 'L', 'XL', 'XXL'],
                'colors'      => ['White', 'Blue', 'Black'],
                'images'      => [
                    'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop&q=80',
                ],
                'featured'   => 1,
                'in_stock'   => 1,
                'created_at' => $now,
            ],
            [
                'name'        => 'Premium Cotton T-Shirt',
                'price'       => 599,
                'category'    => "Men's Wear",
                'subcategory' => 'T-Shirts',
                'description' => 'Comfortable cotton t-shirt for everyday wear',
                'material'    => 'Cotton',
                'sizes'       => ['S', 'M', 'L', 'XL', 'XXL'],
                'colors'      => ['Black', 'White', 'Navy', 'Grey'],
                'images'      => [
                    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&h=800&fit=crop&q=80',
                ],
                'featured'   => 1,
                'in_stock'   => 1,
                'created_at' => $now,
            ],
            [
                'name'        => 'Party Wear Frock',
                'price'       => 899,
                'category'    => "Kids' Wear",
                'subcategory' => 'Frocks',
                'description' => 'Beautiful party frock for little princesses',
                'material'    => 'Silk Blend',
                'sizes'       => ['2-3Y', '4-5Y', '6-7Y'],
                'colors'      => ['Pink', 'Purple', 'White'],
                'images'      => [
                    'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&h=800&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&h=800&fit=crop&q=80',
                ],
                'featured'   => 1,
                'in_stock'   => 1,
                'created_at' => $now,
            ],
        ];

        $users = [
            [
                'name'       => 'Navya Admin',
                'email'      => 'admin@navya.com',
                'password'   => password_hash('admin123', PASSWORD_BCRYPT),
                'role'       => 'admin',
                'phone'      => '+91 9000000000',
                'created_at' => $now,
            ],
            [
                'name'       => 'John Doe',
                'email'      => 'john@example.com',
                'password'   => password_hash('password123', PASSWORD_BCRYPT),
                'role'       => 'customer',
                'phone'      => '+91 9876543210',
                'created_at' => $now,
            ],
            [
                'name'       => 'Jane Smith',
                'email'      => 'jane@example.com',
                'password'   => password_hash('password123', PASSWORD_BCRYPT),
                'role'       => 'customer',
                'phone'      => '+91 9876543211',
                'created_at' => $now,
            ],
        ];

        $orders = [
            [
                'order_number'  => 'ORD001',
                'customer_name' => 'John Doe',
                'email'         => 'john@example.com',
                'phone'         => '+91 9876543210',
                'address'       => '123 MG Road, Bangalore, Karnataka',
                'city'          => 'Bangalore',
                'pincode'       => '560001',
                'items'         => [
                    [
                        'productId' => null,
                        'name'      => 'Elegant Silk Kurta',
                        'quantity'  => 1,
                        'price'     => 2499,
                        'size'      => 'M',
                        'color'     => 'Maroon',
                    ],
                ],
                'total'        => 2499,
                'status'       => 'Delivered',
                'order_date'   => '2024-01-20',
                'delivery_date'=> '2024-01-25',
                'user_id'      => null,
                'created_at'   => $now,
            ],
            [
                'order_number'  => 'ORD002',
                'customer_name' => 'Jane Smith',
                'email'         => 'jane@example.com',
                'phone'         => '+91 9876543211',
                'address'       => '456 Park Street, Mumbai, Maharashtra',
                'city'          => 'Mumbai',
                'pincode'       => '400001',
                'items'         => [
                    [
                        'productId' => null,
                        'name'      => 'Formal Cotton Shirt',
                        'quantity'  => 2,
                        'price'     => 1299,
                        'size'      => 'L',
                        'color'     => 'Blue',
                    ],
                ],
                'total'        => 2598,
                'status'       => 'Shipped',
                'order_date'   => '2024-03-15',
                'delivery_date'=> null,
                'user_id'      => null,
                'created_at'   => $now,
            ],
        ];

        $newsletter = [
            [
                'email'           => 'subscriber1@example.com',
                'subscribed_date' => '2024-01-10',
                'created_at'      => $now,
            ],
            [
                'email'           => 'subscriber2@example.com',
                'subscribed_date' => '2024-02-15',
                'created_at'      => $now,
            ],
        ];

        $categoryModel = model(CategoryModel::class);
        if ($categoryModel->countAll() === 0) {
            foreach ($categories as $category) {
                $categoryModel->insert($category);
            }
        }

        $productModel = model(ProductModel::class);
        if ($productModel->countAll() === 0) {
            foreach ($products as $product) {
                $productModel->insert($product);
            }
        }

        $userModel = model(UserModel::class);
        if ($userModel->countAll() === 0) {
            foreach ($users as $user) {
                $userModel->insert($user);
            }
        }

        $orderModel = model(OrderModel::class);
        if ($orderModel->countAll() === 0) {
            foreach ($orders as $order) {
                $orderModel->insert($order);
            }
        }

        $newsletterModel = model(NewsletterModel::class);
        if ($newsletterModel->countAll() === 0) {
            foreach ($newsletter as $entry) {
                $newsletterModel->insert($entry);
            }
        }

        // Status checks & contacts just to ensure tables are created
        $statusModel = model(StatusCheckModel::class);
        if ($statusModel->countAll() === 0) {
            $statusModel->insert([
                'client_name' => 'Initial Seed',
                'timestamp'   => $now,
            ]);
        }

        $contactModel = model(ContactModel::class);
        if ($contactModel->countAll() === 0) {
            $contactModel->insert([
                'name'       => 'Navya Customer',
                'email'      => 'customer@example.com',
                'subject'    => 'Welcome',
                'message'    => 'Seed data placeholder.',
                'created_at' => $now,
            ]);
        }
    }
}

