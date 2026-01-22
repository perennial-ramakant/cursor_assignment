<?php

namespace App\Filters;

use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;

class CorsFilter implements FilterInterface
{
    private function applyHeaders(?ResponseInterface $response, ?RequestInterface $request = null): ?ResponseInterface
    {
        $origins = array_filter(array_map('trim', explode(',', (string) env('navya.corsOrigins', '*'))));
        $originHeader = $request?->getHeaderLine('Origin') ?? '*';
        $origin = in_array('*', $origins, true) ? '*' : ($originHeader && in_array($originHeader, $origins, true) ? $originHeader : ($origins[0] ?? '*'));

        $headers = [
            'Access-Control-Allow-Origin'      => $origin,
            'Access-Control-Allow-Credentials' => 'true',
            'Access-Control-Allow-Methods'     => 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
            'Access-Control-Allow-Headers'     => 'Authorization, Content-Type',
            'Access-Control-Max-Age'           => '86400',
        ];

        $resp = $response ?? service('response');
        foreach ($headers as $key => $value) {
            $resp->setHeader($key, $value);
        }

        return $resp;
    }

    public function before(RequestInterface $request, $arguments = null)
    {
        if (strtoupper($request->getMethod()) === 'OPTIONS') {
            $response = $this->applyHeaders(null, $request);
            return $response->setStatusCode(204);
        }

        $this->applyHeaders(null, $request);
        return null;
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        $this->applyHeaders($response, $request);
    }
}

