<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 * 
 * REST API Routes Only
 * This backend serves only REST API endpoints
 * Frontend is completely separate and calls these APIs
 */

// Handle OPTIONS requests for CORS preflight
$routes->options('api/(:any)', function() {
    $origins = array_filter(array_map('trim', explode(',', (string) env('navya.corsOrigins', '*'))));
    $originHeader = $_SERVER['HTTP_ORIGIN'] ?? '*';
    $origin = in_array('*', $origins, true) ? '*' : ($originHeader && in_array($originHeader, $origins, true) ? $originHeader : ($origins[0] ?? '*'));
    
    return service('response')
        ->setHeader('Access-Control-Allow-Origin', $origin)
        ->setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS')
        ->setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type')
        ->setHeader('Access-Control-Allow-Credentials', 'true')
        ->setHeader('Access-Control-Max-Age', '86400')
        ->setStatusCode(204);
});

// API Routes - All REST API endpoints
$routes->group('api', ['namespace' => 'App\Controllers\Api'], static function (RouteCollection $routes) {
    // Public endpoints (no authentication required)
    $routes->get('/', 'StatusController::root');
    $routes->get('status', 'StatusController::index');
    $routes->post('status', 'StatusController::create');

    // Authentication endpoints
    $routes->post('auth/signup', 'AuthController::signup');
    $routes->post('auth/login', 'AuthController::login');
    
    // Protected customer endpoints
    $routes->group('', ['filter' => 'jwt'], static function (RouteCollection $routes) {
        $routes->group('', ['filter' => 'customer'], static function (RouteCollection $routes) {
            $routes->get('auth/me', 'AuthController::me');
            $routes->get('orders/my-orders', 'OrderController::myOrders');
            
            // Cart endpoints
            $routes->get('cart', 'CartController::index');
            $routes->post('cart', 'CartController::create');
            $routes->put('cart/(:num)', 'CartController::update/$1');
            $routes->delete('cart/(:num)', 'CartController::delete/$1');
            $routes->delete('cart', 'CartController::clear');
        });
    });

    // Product endpoints (public - read only)
    $routes->get('products', 'ProductController::index');
    $routes->get('products/(:num)', 'ProductController::show/$1');

    // Category endpoints (public - read only)
    $routes->get('categories', 'CategoryController::index');

    // Homepage settings endpoints (public - read only)
    $routes->get('homepage', 'HomepageController::index');

    // Order creation (public - customers can create orders)
    $routes->post('orders', 'OrderController::create');

    // Newsletter subscription (public)
    $routes->post('newsletter/subscribe', 'NewsletterController::subscribe');

    // Contact form (public)
    $routes->post('contact', 'ContactController::create');

    // Protected Admin endpoints (require JWT authentication + admin role)
    $routes->group('', ['filter' => 'jwt'], static function (RouteCollection $routes) {
        $routes->group('', ['filter' => 'admin'], static function (RouteCollection $routes) {
            // Order management
            $routes->get('orders', 'OrderController::index');
            $routes->get('orders/(:segment)', 'OrderController::show/$1');
            $routes->patch('orders/(:segment)/status', 'OrderController::updateStatus/$1');

            // User management
            $routes->get('users', 'UserController::index');

            // Newsletter management
            $routes->get('newsletter/subscribers', 'NewsletterController::index');

            // Dashboard statistics
            $routes->get('dashboard/stats', 'DashboardController::stats');

            // Product management (CRUD)
            $routes->post('products', 'ProductController::create');
            $routes->put('products/(:num)', 'ProductController::update/$1');
            $routes->delete('products/(:num)', 'ProductController::delete/$1');

            // Category management (CRUD)
            $routes->post('categories', 'CategoryController::create');
            $routes->put('categories/(:num)', 'CategoryController::update/$1');
            $routes->delete('categories/(:num)', 'CategoryController::delete/$1');

            // Homepage settings management
            $routes->put('homepage', 'HomepageController::update');

            // Image upload endpoints
            $routes->post('upload/image', 'UploadController::image');
            $routes->post('upload/images', 'UploadController::images');
        });
    });
});
