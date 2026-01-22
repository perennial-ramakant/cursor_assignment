<?php

namespace App\Controllers\Api;

class UploadController extends BaseApiController
{
    public function image()
    {
        $file = $this->request->getFile('image');
        
        if (!$file || !$file->isValid()) {
            return $this->respondError('No valid image file provided', 400);
        }

        // Validate file type
        $allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
        if (!in_array($file->getMimeType(), $allowedTypes)) {
            return $this->respondError('Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.', 400);
        }

        // Validate file size (max 10MB)
        $maxSize = 10 * 1024 * 1024; // 10MB in bytes
        if ($file->getSize() > $maxSize) {
            return $this->respondError('File size too large. Maximum size is 10MB.', 400);
        }

        // Store in public/uploads/assets for easier access
        // The move() method will automatically create the directory if it doesn't exist
        $publicPath = FCPATH . 'uploads' . DIRECTORY_SEPARATOR . 'assets' . DIRECTORY_SEPARATOR;
        
        // Generate unique filename
        $originalName = $file->getName();
        $extension = $file->getClientExtension();
        $newName = time() . '_' . uniqid() . '.' . $extension;

        // Move uploaded file (move() will create directory if needed)
        try {
            if (!$file->move($publicPath, $newName)) {
                return $this->respondError('Failed to upload image. Please check directory permissions.', 500);
            }
        } catch (\Exception $e) {
            return $this->respondError('Failed to upload image: ' . $e->getMessage(), 500);
        }

        // Get the actual server URL from the request (with fallback for proxies)
        $uri = $this->request->getUri();
        
        // Detect scheme (check for proxy headers first)
        $scheme = 'http';
        if ($this->request->getServer('HTTP_X_FORWARDED_PROTO') === 'https') {
            $scheme = 'https';
        } elseif ($this->request->getServer('HTTPS') === 'on' || $this->request->getServer('SERVER_PORT') == 443) {
            $scheme = 'https';
        } else {
            $scheme = $uri->getScheme() ?: 'http';
        }
        
        // Detect host (prefer forwarded host for proxies)
        $host = $this->request->getServer('HTTP_X_FORWARDED_HOST');
        if (!$host) {
            $host = $this->request->getServer('HTTP_HOST');
        }
        if (!$host) {
            $host = $uri->getHost();
        }
        if (!$host) {
            $host = $this->request->getServer('SERVER_NAME') ?: 'localhost';
        }
        
        // Remove port from host if present (we'll handle it separately)
        $host = preg_replace('/:\d+$/', '', $host);
        
        // Build base URL - include /public/ since backend is served from public directory
        $baseUrl = $scheme . '://' . $host . '/public/';
        
        $imageUrl = $baseUrl . 'uploads/assets/' . $newName;

        return $this->respondSuccess([
            'url' => $imageUrl,
            'path' => 'uploads/assets/' . $newName,
            'filename' => $newName,
            'original_name' => $originalName,
        ]);
    }

    public function images()
    {
        // Use getFileMultiple to handle multiple file uploads with 'images[]' name
        $uploadFiles = $this->request->getFileMultiple('images');
        
        if (!$uploadFiles || empty($uploadFiles)) {
            return $this->respondError('No image files provided', 400);
        }

        $uploadedImages = [];
        $errors = [];

        // Store in public/uploads/assets for easier access
        // The move() method will automatically create the directory if it doesn't exist
        $publicPath = FCPATH . 'uploads' . DIRECTORY_SEPARATOR . 'assets' . DIRECTORY_SEPARATOR;

        $allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
        $maxSize = 10 * 1024 * 1024; // 10MB
        
        // Get the actual server URL from the request (with fallback for proxies)
        $uri = $this->request->getUri();
        
        // Detect scheme (check for proxy headers first)
        $scheme = 'http';
        if ($this->request->getServer('HTTP_X_FORWARDED_PROTO') === 'https') {
            $scheme = 'https';
        } elseif ($this->request->getServer('HTTPS') === 'on' || $this->request->getServer('SERVER_PORT') == 443) {
            $scheme = 'https';
        } else {
            $scheme = $uri->getScheme() ?: 'http';
        }
        
        // Detect host (prefer forwarded host for proxies)
        $host = $this->request->getServer('HTTP_X_FORWARDED_HOST');
        if (!$host) {
            $host = $this->request->getServer('HTTP_HOST');
        }
        if (!$host) {
            $host = $uri->getHost();
        }
        if (!$host) {
            $host = $this->request->getServer('SERVER_NAME') ?: 'localhost';
        }
        
        // Remove port from host if present (we'll handle it separately)
        $host = preg_replace('/:\d+$/', '', $host);
        
        // Build base URL - include /public/ since backend is served from public directory
        $baseUrl = $scheme . '://' . $host . '/public/';

        foreach ($uploadFiles as $file) {
            if (!$file->isValid()) {
                $errors[] = $file->getName() . ': Invalid file';
                continue;
            }

            // Validate file type
            if (!in_array($file->getMimeType(), $allowedTypes)) {
                $errors[] = $file->getName() . ': Invalid file type';
                continue;
            }

            // Validate file size
            if ($file->getSize() > $maxSize) {
                $errors[] = $file->getName() . ': File too large';
                continue;
            }

            // Generate unique filename
            $originalName = $file->getName();
            $extension = $file->getClientExtension();
            $newName = time() . '_' . uniqid() . '.' . $extension;

            // Move uploaded file (move() will create directory if needed)
            try {
                if ($file->move($publicPath, $newName)) {
                    $uploadedImages[] = [
                        'url' => $baseUrl . 'uploads/assets/' . $newName,
                        'path' => 'uploads/assets/' . $newName,
                        'filename' => $newName,
                        'original_name' => $originalName,
                    ];
                } else {
                    $errors[] = $originalName . ': Failed to upload';
                }
            } catch (\Exception $e) {
                $errors[] = $originalName . ': ' . $e->getMessage();
            }
        }

        if (empty($uploadedImages)) {
            return $this->respondError('No images were uploaded successfully. ' . implode(', ', $errors), 400);
        }

        return $this->respondSuccess([
            'images' => $uploadedImages,
            'errors' => $errors,
        ]);
    }
}

