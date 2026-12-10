// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vite-plus/test';

describe('workspace dependency security', () => {
    it('excludes ws 8 releases affected by GHSA-37g9-w4hg-h9qr', { timeout: 1000 }, () => {
        expect.assertions(1);
        const lock = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
        const affected = lock
            .split('\n')
            .filter((line) => line.startsWith('  ws@8.'))
            .filter((line) => Number(line.split('.')[1]) < 23);
        expect(affected).toStrictEqual([]);
    });
});
