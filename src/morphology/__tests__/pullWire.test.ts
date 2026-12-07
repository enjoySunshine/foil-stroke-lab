import { expect, test } from 'vitest';

import { Mask } from '../../Mask.ts';

test('thin cross, thinning', () => {
  const mask = testUtils.createMask([
    [0, 0, 0, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0],
  ]);

  expect(mask.pullWire()).toMatchMaskData([
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
  ]);
});

test('thick cross, thinning', () => {
  const mask = testUtils.createMask([
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 1, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 1, 1, 0, 0, 0],
    [1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1],
    [0, 0, 0, 1, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 1, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
  ]);

  expect(mask.pullWire()).toMatchMaskData([
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
  ]);
});

test('block, thinning', () => {
  const mask = new Mask(3, 3).fill(1);
  const wire = mask.pullWire();

  expect(wire.getNbNonZeroPixels()).toBe(1);
  expect(wire.getBit(1, 1)).toBe(1);
});

test('empty mask, thinning', () => {
  const mask = new Mask(3, 3);

  expect(mask.pullWire().getNbNonZeroPixels()).toBe(0);
});

test('thin mask is unchanged', () => {
  const mask = testUtils.createMask([
    [0, 0, 0, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0],
  ]);

  expect(mask.pullWire()).toMatchMask(mask);
});

test('out option is used', () => {
  const mask = testUtils.createMask([
    [1, 1, 1],
    [1, 1, 1],
    [1, 1, 1],
  ]);
  const out = new Mask(3, 3);

  const wire = mask.pullWire({ out });

  expect(wire).toBe(out);
  expect(wire.getNbNonZeroPixels()).toBe(1);
});
