<?php

declare(strict_types=1);

namespace Formbraid\Laravel\Tests;

use Carbon\CarbonImmutable;
use Carbon\CarbonInterval;
use Composer\InstalledVersions;
use PHPUnit\Framework\TestCase;

final class CarbonDependencyTest extends TestCase
{
    public function test_carbon_uses_a_fixed_version_and_keeps_normal_date_and_duration_behavior(): void
    {
        $version = InstalledVersions::getVersion('nesbot/carbon');

        self::assertNotNull($version);
        self::assertTrue(version_compare($version, '3.15.2', '>='));
        self::assertSame('2026-12-12', CarbonImmutable::parse('2026-12-12', 'UTC')->isoFormat('YYYY-MM-DD'));
        self::assertEquals(135, CarbonInterval::fromString('2 hours 15 minutes')->totalMinutes);
    }
}
