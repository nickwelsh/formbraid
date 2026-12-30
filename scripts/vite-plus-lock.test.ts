// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vite-plus/test';

function versions(lock: string, pattern: RegExp): Array<string> {
    return [...lock.matchAll(pattern)].map((match) => match.groups?.['version'] ?? '');
}

function isPatched(version: string): boolean {
    const [major = 0, minor = 0] = version.split('.').map(Number);
    return major > 1 || (major === 1 && minor >= 12);
}

describe('vite+ security baseline', () => {
    it('locks a patched CLI and matching native packages', () => {
        expect.hasAssertions();

        const lock = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
        const cli = versions(lock, /^ {2}vite-plus@(?<version>\d+\.\d+\.\d+):$/gmu);
        const native = versions(
            lock,
            /^ {2}'@voidzero-dev\/vite-plus-(?:darwin|linux|win32)[^@]+@(?<version>\d+\.\d+\.\d+)':$/gmu,
        );
        const core = versions(lock, /^ {2}'@voidzero-dev\/vite-plus-core@(?<version>\d+\.\d+\.\d+)':$/gmu);

        expect(cli).toHaveLength(1);
        expect(cli.every((version) => isPatched(version))).toBe(true);
        expect(native.length).toBeGreaterThan(0);
        expect(new Set(native)).toStrictEqual(new Set(cli));
        expect(core).toHaveLength(1);
    }, 1000);
});
