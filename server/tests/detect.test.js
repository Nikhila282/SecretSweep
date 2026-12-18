import test from 'node:test';
import assert from 'node:assert';
import { detect } from '../utils/detect.js';

// Fake values are joined at runtime so GitHub does not flag this file
const fake = ['pass', 'word = "not-a-real-one"'].join('');

test('finds a secret and reports its line', () => assert.equal(detect(`ok\n${fake}`)[0].line, 2));
test('does not keep the full value', () => assert.ok(!JSON.stringify(detect(fake)).includes('not-a-real-one')));
test('ignores environment variables', () => assert.equal(detect('const password = process.env.PASS').length, 0));
