// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vite-plus/test';

function lockedVersions(): ReadonlyArray<string> {
    const lock = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
    const [packages = ''] = lock.split('\nsnapshots:');
    return Array.from(
        packages.matchAll(/^ {2}semver@(?<version>[^:\s]+):$/gmu),
        (match) => match.groups?.['version'] ?? '',
    );
}

function isPatched(version: string): boolean {
    const [major = 0, minor = 0, patch = 0] = version.split('.').map(Number);
    return (
        major > 7 ||
        (major === 7 && (minor > 8 || (minor === 8 && patch >= 6))) ||
        (major === 6 && (minor > 3 || (minor === 3 && patch >= 2))) ||
        (major === 5 && (minor > 7 || (minor === 7 && patch >= 3)))
    );
}

describe('locked semver', () => {
    it('keeps every version at the patched range-parsing baseline', () => {
        expect.hasAssertions();
        const versions = lockedVersions();
        expect(versions.length).toBeGreaterThan(0);
        expect(versions.filter((version) => !isPatched(version))).toStrictEqual([]);
    }, 1000);
});
