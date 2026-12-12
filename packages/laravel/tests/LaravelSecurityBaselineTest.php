<?php

declare(strict_types=1);

namespace Formbraid\Laravel\Tests;

use Illuminate\Foundation\Application;
use PHPUnit\Framework\TestCase;

final class LaravelSecurityBaselineTest extends TestCase
{
    public function test_locked_test_harness_uses_a_patched_framework(): void
    {
        self::assertTrue(version_compare(Application::VERSION, '13.46.0', '>='));
    }
}
