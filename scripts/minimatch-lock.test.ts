// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vite-plus/test';

function atLeast(match: RegExpMatchArray, minimum: [number, number, number]): boolean {
    const { major, minor, patch } = match.groups ?? {};
    const [minMajor, minMinor, minPatch] = minimum;

    return (
        Number(major) > minMajor ||
        (Number(major) === minMajor &&
            (Number(minor) > minMinor || (Number(minor) === minMinor && Number(patch) >= minPatch)))
    );
}

describe('minimatch security lockfile', () => {
    it('keeps every minimatch and nonrecursive matcher at a patched version', () => {
        expect.hasAssertions();

        const lock = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
        const minimatch = [...lock.matchAll(/^ {2}minimatch@(?<major>\d+)\.(?<minor>\d+)\.(?<patch>\d+):/gmu)];
        const matcher = [
            ...lock.matchAll(/^ {2}'@isaacs\/nonrecursive-glob-match@(?<major>\d+)\.(?<minor>\d+)\.(?<patch>\d+)':/gmu),
        ];

        expect(minimatch.length).toBeGreaterThan(0);
        expect(matcher.length).toBeGreaterThan(0);

        for (const match of minimatch) {
            expect(atLeast(match, [11, 0, 31])).toBe(true);
        }

        for (const match of matcher) {
            expect(atLeast(match, [1, 1, 11])).toBe(true);
        }
    }, 10_000);
});
