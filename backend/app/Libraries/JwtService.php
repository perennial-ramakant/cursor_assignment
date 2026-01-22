<?php

namespace App\Libraries;

use Exception;

class JwtService
{
    private static function base64UrlEncode(string $data): string
    {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }

    private static function base64UrlDecode(string $data): string
    {
        $remainder = strlen($data) % 4;
        if ($remainder > 0) {
            $data .= str_repeat('=', 4 - $remainder);
        }

        return base64_decode(strtr($data, '-_', '+/')) ?: '';
    }

    public static function generate(array $claims, ?int $expiresMinutes = null): string
    {
        $secret = env('navya.jwtSecret', 'supersecret-navya-key');
        $ttl = $expiresMinutes ?? (int) env('navya.accessTokenMinutes', 1440);

        $header = ['alg' => 'HS256', 'typ' => 'JWT'];
        $payload = array_merge($claims, [
            'exp' => time() + max($ttl, 1) * 60,
            'iat' => time(),
        ]);

        $segments = [
            self::base64UrlEncode(json_encode($header, JSON_THROW_ON_ERROR)),
            self::base64UrlEncode(json_encode($payload, JSON_THROW_ON_ERROR)),
        ];

        $signature = hash_hmac('sha256', implode('.', $segments), $secret, true);
        $segments[] = self::base64UrlEncode($signature);

        return implode('.', $segments);
    }

    /**
     * @return array<string, mixed>
     */
    public static function decode(string $token): array
    {
        $secret = env('navya.jwtSecret', 'supersecret-navya-key');
        $parts = explode('.', $token);

        if (count($parts) !== 3) {
            throw new Exception('Invalid token format');
        }

        [$headerB64, $payloadB64, $signatureB64] = $parts;

        $payloadJson = self::base64UrlDecode($payloadB64);
        $payload = json_decode($payloadJson, true, 512, JSON_THROW_ON_ERROR);

        $expectedSig = self::base64UrlEncode(hash_hmac('sha256', "{$headerB64}.{$payloadB64}", $secret, true));

        if (! hash_equals($expectedSig, $signatureB64)) {
            throw new Exception('Token signature mismatch');
        }

        if (! isset($payload['exp']) || time() >= (int) $payload['exp']) {
            throw new Exception('Token expired');
        }

        return $payload;
    }
}

