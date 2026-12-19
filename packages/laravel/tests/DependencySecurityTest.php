<?php

declare(strict_types=1);

namespace Formbraid\Laravel\Tests;

use Composer\InstalledVersions;
use PHPUnit\Framework\TestCase;

final class DependencySecurityTest extends TestCase
{
    public function test_installed_guzzle_includes_the_proxy_configuration_fix(): void
    {
        $version = InstalledVersions::getVersion('guzzlehttp/guzzle');
        self::assertNotNull($version);

        $minimum = str_starts_with($version, '7.') ? '7.19.1' : '8.8.1';
        self::assertTrue(
            version_compare($version, $minimum, '>='),
            "Guzzle {$version} is below the fixed version {$minimum} (GHSA-jxpx-53gf-mvvw).",
        );
    }
}
