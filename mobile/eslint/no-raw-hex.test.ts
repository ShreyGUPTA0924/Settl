/** @jest-environment node */
import { describe, expect, test } from '@jest/globals';
import { Linter } from 'eslint';
import * as fc from 'fast-check';

import noRawHex from './no-raw-hex';

const linter = new Linter();
const problems = (code: string, filename: string) => linter.verify(code, [noRawHex], { filename });

const hexDigit = fc.constantFrom(...'0123456789abcdefABCDEF');
const hexColour = fc
  .constantFrom(3, 4, 6, 8)
  .chain((length) => fc.string({ unit: hexDigit, minLength: length, maxLength: length }))
  .map((digits) => `#${digits}`);

describe('no raw hex colours', () => {
  test('rejects every hex colour outside src/design', () => {
    fc.assert(
      fc.property(hexColour, (colour) => {
        expect(problems(`const c = '${colour}';`, 'src/features/home/screen.js')).toHaveLength(1);
        expect(problems(`const c = \`${colour}\`;`, 'src/app/index.js')).toHaveLength(1);
      }),
    );
  });

  test('allows hex colours inside src/design', () => {
    fc.assert(
      fc.property(hexColour, (colour) => {
        expect(problems(`const c = '${colour}';`, 'src/design/tokens/colour.js')).toHaveLength(0);
      }),
    );
  });

  test('leaves ordinary text with a # alone', () => {
    expect(problems(`const t = 'Room #12, #settled';`, 'src/app/index.js')).toHaveLength(0);
  });
});
