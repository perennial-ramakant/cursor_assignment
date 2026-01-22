<?php

namespace App\Controllers\Web;

use App\Controllers\BaseController;

class AppController extends BaseController
{
    public function index(?string $message = null)
    {
        // Serve the React SPA for all non-API routes
        // All routing is handled by React Router (HashRouter) on the frontend
        // Backend only handles API calls at /api/* endpoints
        return view('app', $this->resolveAssets());
    }

    /**
     * @return array{cssFiles: list<string>, jsFiles: list<string>, favicon: string}
     */
    private function resolveAssets(): array
    {
        $publicPath = FCPATH . 'app' . DIRECTORY_SEPARATOR;
        $manifestPath = $publicPath . 'asset-manifest.json';

        $assets = [
            'cssFiles' => [],
            'jsFiles'  => [],
            'favicon'  => base_url('app/Navya_logo.png'),
        ];

        if (! is_file($manifestPath)) {
            return $this->applyFallbackAssets($assets);
        }

        $manifest = json_decode(file_get_contents($manifestPath) ?: '[]', true);
        if (! is_array($manifest)) {
            return $this->applyFallbackAssets($assets);
        }

        $entrypoints = $manifest['entrypoints'] ?? [];
        if (! is_array($entrypoints) || $entrypoints === []) {
            return $this->applyFallbackAssets($assets);
        }

        foreach ($entrypoints as $entry) {
            if (! is_string($entry)) {
                continue;
            }

            if (str_ends_with($entry, '.css')) {
                $assets['cssFiles'][] = base_url('app/' . ltrim($entry, '/'));
            } elseif (str_ends_with($entry, '.js')) {
                $assets['jsFiles'][] = base_url('app/' . ltrim($entry, '/'));
            }
        }

        if ($assets['cssFiles'] === [] || $assets['jsFiles'] === []) {
            return $this->applyFallbackAssets($assets);
        }

        return $assets;
    }

    /**
     * @param array{cssFiles: list<string>, jsFiles: list<string>, favicon: string} $assets
     *
     * @return array{cssFiles: list<string>, jsFiles: list<string>, favicon: string}
     */
    private function applyFallbackAssets(array $assets): array
    {
        // Try to find the actual build files if manifest reading failed
        $publicPath = FCPATH . 'app' . DIRECTORY_SEPARATOR . 'static' . DIRECTORY_SEPARATOR;
        
        // Find CSS file
        $cssFiles = glob($publicPath . 'css' . DIRECTORY_SEPARATOR . 'main.*.css');
        if (!empty($cssFiles)) {
            $assets['cssFiles'] = [base_url('app/static/css/' . basename($cssFiles[0]))];
        }
        
        // Find JS file
        $jsFiles = glob($publicPath . 'js' . DIRECTORY_SEPARATOR . 'main.*.js');
        if (!empty($jsFiles)) {
            $assets['jsFiles'] = [base_url('app/static/js/' . basename($jsFiles[0]))];
        }

        return $assets;
    }
}

