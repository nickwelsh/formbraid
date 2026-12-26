<?php

declare(strict_types=1);

namespace Formbraid\Laravel\Tests;

use Composer\InstalledVersions;
use PHPUnit\Framework\TestCase;

final class PintSecurityTest extends TestCase
{
    public function test_installed_pint_includes_the_cache_path_fix(): void
    {
        $version = InstalledVersions::getVersion('laravel/pint');
        self::assertNotNull($version);
        self::assertTrue(
            version_compare($version, '1.32.2', '>='),
            "Pint {$version} is below 1.32.2 (GHSA-x3fj-vxgr-g763).",
        );
    }
}
