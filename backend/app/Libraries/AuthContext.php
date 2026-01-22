<?php

namespace App\Libraries;

/**
 * Lightweight request-scoped storage for the authenticated user.
 * CodeIgniter filters/controllers share a single PHP request, so static props
 * are sufficient and avoid introducing a custom service provider.
 */
class AuthContext
{
    private static ?array $user = null;

    public static function setUser(?array $user): void
    {
        self::$user = $user;
    }

    public static function user(): ?array
    {
        return self::$user;
    }
}

