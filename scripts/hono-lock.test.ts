// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vite-plus/test';

function lockedVersions(): ReadonlyArray<string> {
    const lock = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
    const [packages = ''] = lock.split('\nsnapshots:');
    return Array.from(
        packages.matchAll(/^ {2}hono@(?<version>[^:\s]+):$/gmu),
        (match) => match.groups?.['version'] ?? '',
    );
}

function isPatched(version: string): boolean {
    if (!/^\d+\.\d+\.\d+$/u.test(version)) {
        return false;
    }
    const [major = 0, minor = 0, patch = 0] = version.split('.').map(Number);
    return (
        major > 5 ||
        (major === 5 && (minor > 0 || patch >= 5)) ||
        (major === 4 && (minor > 13 || (minor === 13 && patch >= 28)))
    );
}

describe('locked Hono', () => {
    it('keeps every version at a patched baseline', () => {
        expect.hasAssertions();
        const versions = lockedVersions();
        expect(versions.length).toBeGreaterThan(0);
        expect(versions.filter((version) => !isPatched(version))).toStrictEqual([]);
    }, 1000);
});
