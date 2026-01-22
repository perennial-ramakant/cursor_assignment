<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class SeedDummyData extends Migration
{
    public function up()
    {
        $db = \Config\Database::connect();
        $now = date('Y-m-d H:i:s');

        // Seed Users
        $users = [
            [
                'name' => 'Admin User',
                'email' => 'admin@navyaclothingo.com',
                'password' => password_hash('admin123', PASSWORD_DEFAULT),
                'role' => 'admin',
                'phone' => '+1234567890',
                'created_at' => $now,
            ],
            [
                'name' => 'John Doe',
                'email' => 'john@example.com',
                'password' => password_hash('password123', PASSWORD_DEFAULT),
                'role' => 'customer',
                'phone' => '+1234567891',
                'created_at' => $now,
            ],
            [
                'name' => 'Jane Smith',
                'email' => 'jane@example.com',
                'password' => password_hash('password123', PASSWORD_DEFAULT),
                'role' => 'customer',
                'phone' => '+1234567892',
                'created_at' => $now,
            ],
        ];

        foreach ($users as $user) {
            $db->table('users')->insert($user);
        }

        // Seed Categories
        $categories = [
            [
                'name' => 'Men\'s Clothing',
                'description' => 'Stylish and comfortable clothing for men',
                'image' => 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500',
                'subcategories' => json_encode(['T-Shirts', 'Shirts', 'Pants', 'Jeans']),
                'created_at' => $now,
            ],
            [
                'name' => 'Women\'s Clothing',
                'description' => 'Fashionable clothing for women',
                'image' => 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500',
                'subcategories' => json_encode(['Dresses', 'Tops', 'Bottoms', 'Skirts']),
                'created_at' => $now,
            ],
            [
                'name' => 'Accessories',
                'description' => 'Complete your look with our accessories',
                'image' => 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500',
                'subcategories' => json_encode(['Bags', 'Watches', 'Jewelry', 'Belts']),
                'created_at' => $now,
            ],
        ];

        $categoryIds = [];
        foreach ($categories as $category) {
            $db->table('categories')->insert($category);
            $categoryIds[] = $db->insertID();
        }

        // Seed Products
        $products = [
            // Men's Products
            [
                'name' => 'Classic White T-Shirt',
                'price' => 29.99,
                'category' => 'Men\'s Clothing',
                'subcategory' => 'T-Shirts',
                'description' => 'Comfortable and stylish white t-shirt made from premium cotton. Perfect for everyday wear.',
                'material' => '100% Cotton',
                'sizes' => json_encode(['S', 'M', 'L', 'XL', 'XXL']),
                'colors' => json_encode(['White', 'Black', 'Navy Blue', 'Gray']),
                'images' => json_encode([
                    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
                    'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400',
                ]),
                'featured' => 1,
                'in_stock' => 1,
                'category_id' => $categoryIds[0],
                'created_at' => $now,
            ],
            [
                'name' => 'Slim Fit Denim Jeans',
                'price' => 79.99,
                'category' => 'Men\'s Clothing',
                'subcategory' => 'Jeans',
                'description' => 'Premium denim jeans with slim fit design. Comfortable and durable.',
                'material' => '98% Cotton, 2% Elastane',
                'sizes' => json_encode(['28', '30', '32', '34', '36', '38']),
                'colors' => json_encode(['Blue', 'Black', 'Light Blue']),
                'images' => json_encode([
                    'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
                    'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400',
                ]),
                'featured' => 1,
                'in_stock' => 1,
                'category_id' => $categoryIds[0],
                'created_at' => $now,
            ],
            [
                'name' => 'Casual Button-Down Shirt',
                'price' => 49.99,
                'category' => 'Men\'s Clothing',
                'subcategory' => 'Shirts',
                'description' => 'Versatile button-down shirt perfect for casual and semi-formal occasions.',
                'material' => '100% Cotton',
                'sizes' => json_encode(['S', 'M', 'L', 'XL', 'XXL']),
                'colors' => json_encode(['White', 'Blue', 'Gray', 'Navy']),
                'images' => json_encode([
                    'https://images.unsplash.com/photo-1594938291221-94f18e0e7981?w=400',
                    'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400',
                ]),
                'featured' => 0,
                'in_stock' => 1,
                'category_id' => $categoryIds[0],
                'created_at' => $now,
            ],
            // Women's Products
            [
                'name' => 'Floral Summer Dress',
                'price' => 69.99,
                'category' => 'Women\'s Clothing',
                'subcategory' => 'Dresses',
                'description' => 'Beautiful floral print summer dress. Lightweight and comfortable for warm weather.',
                'material' => '100% Polyester',
                'sizes' => json_encode(['XS', 'S', 'M', 'L', 'XL']),
                'colors' => json_encode(['Floral Pink', 'Floral Blue', 'Floral Yellow']),
                'images' => json_encode([
                    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
                    'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400',
                ]),
                'featured' => 1,
                'in_stock' => 1,
                'category_id' => $categoryIds[1],
                'created_at' => $now,
            ],
            [
                'name' => 'Elegant Blouse',
                'price' => 54.99,
                'category' => 'Women\'s Clothing',
                'subcategory' => 'Tops',
                'description' => 'Elegant blouse perfect for office or evening wear. Classic design with modern fit.',
                'material' => 'Silk Blend',
                'sizes' => json_encode(['XS', 'S', 'M', 'L', 'XL']),
                'colors' => json_encode(['White', 'Black', 'Navy', 'Beige']),
                'images' => json_encode([
                    'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400',
                    'https://images.unsplash.com/photo-1594633312686-3f2c0a1c8c0d?w=400',
                ]),
                'featured' => 0,
                'in_stock' => 1,
                'category_id' => $categoryIds[1],
                'created_at' => $now,
            ],
            [
                'name' => 'High-Waisted Skinny Jeans',
                'price' => 89.99,
                'category' => 'Women\'s Clothing',
                'subcategory' => 'Bottoms',
                'description' => 'Stylish high-waisted skinny jeans with stretch for comfort.',
                'material' => '98% Cotton, 2% Elastane',
                'sizes' => json_encode(['24', '26', '28', '30', '32']),
                'colors' => json_encode(['Blue', 'Black', 'Light Blue']),
                'images' => json_encode([
                    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400',
                    'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=400',
                ]),
                'featured' => 1,
                'in_stock' => 1,
                'category_id' => $categoryIds[1],
                'created_at' => $now,
            ],
            // Accessories
            [
                'name' => 'Leather Crossbody Bag',
                'price' => 99.99,
                'category' => 'Accessories',
                'subcategory' => 'Bags',
                'description' => 'Premium leather crossbody bag. Perfect size for everyday essentials.',
                'material' => 'Genuine Leather',
                'sizes' => json_encode(['One Size']),
                'colors' => json_encode(['Black', 'Brown', 'Tan']),
                'images' => json_encode([
                    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
                    'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400',
                ]),
                'featured' => 1,
                'in_stock' => 1,
                'category_id' => $categoryIds[2],
                'created_at' => $now,
            ],
            [
                'name' => 'Classic Leather Watch',
                'price' => 149.99,
                'category' => 'Accessories',
                'subcategory' => 'Watches',
                'description' => 'Timeless classic leather watch with stainless steel case.',
                'material' => 'Leather Strap, Stainless Steel',
                'sizes' => json_encode(['One Size']),
                'colors' => json_encode(['Black Strap', 'Brown Strap', 'Blue Strap']),
                'images' => json_encode([
                    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
                    'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400',
                ]),
                'featured' => 0,
                'in_stock' => 1,
                'category_id' => $categoryIds[2],
                'created_at' => $now,
            ],
        ];

        foreach ($products as $product) {
            $db->table('products')->insert($product);
        }
    }

    public function down()
    {
        $db = \Config\Database::connect();
        
        // Delete seeded data (in reverse order due to foreign keys)
        $db->table('products')->truncate();
        $db->table('categories')->truncate();
        $db->table('users')->where('email', 'admin@navyaclothingo.com')->delete();
        $db->table('users')->where('email', 'john@example.com')->delete();
        $db->table('users')->where('email', 'jane@example.com')->delete();
    }
}

