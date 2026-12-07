import type { Mask } from '../Mask.ts';
import { maskToOutputMask } from '../utils/getOutputImage.ts';

export interface PullWireOptions {
  /**
   * Mask to which the resulting wire has to be put.
   */
  out?: Mask;
}

/**
 * Reduce the regions of a mask to a one-pixel-wide wire using the Zhang-Suen
 * thinning algorithm. Pixels outside of the mask are considered to be 0.
 * @see {@link https://en.wikipedia.org/wiki/Thinning_(morphology)}
 * @param mask - The mask to thin.
 * @param options - Pull wire options.
 * @returns The thinned mask.
 */
export function pullWire(mask: Mask, options: PullWireOptions = {}): Mask {
  const wire = maskToOutputMask(mask, options, { clone: true });

  const getBit = (column: number, row: number): number => {
    if (column < 0 || column >= mask.width || row < 0 || row >= mask.height) {
      return 0;
    }
    return wire.getBit(column, row);
  };

  let changed = true;
  while (changed) {
    changed = false;
    for (let step = 0; step < 2; step++) {
      const toDelete: number[] = [];
      for (let row = 0; row < mask.height; row++) {
        for (let column = 0; column < mask.width; column++) {
          if (wire.getBit(column, row) !== 1) continue;

          const p2 = getBit(column, row - 1);
          const p3 = getBit(column + 1, row - 1);
          const p4 = getBit(column + 1, row);
          const p5 = getBit(column + 1, row + 1);
          const p6 = getBit(column, row + 1);
          const p7 = getBit(column - 1, row + 1);
          const p8 = getBit(column - 1, row);
          const p9 = getBit(column - 1, row - 1);

          const neighbours = p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9;
          if (neighbours < 2 || neighbours > 6) continue;

          const transitions =
            (p2 === 0 && p3 === 1 ? 1 : 0) +
            (p3 === 0 && p4 === 1 ? 1 : 0) +
            (p4 === 0 && p5 === 1 ? 1 : 0) +
            (p5 === 0 && p6 === 1 ? 1 : 0) +
            (p6 === 0 && p7 === 1 ? 1 : 0) +
            (p7 === 0 && p8 === 1 ? 1 : 0) +
            (p8 === 0 && p9 === 1 ? 1 : 0) +
            (p9 === 0 && p2 === 1 ? 1 : 0);
          if (transitions !== 1) continue;

          if (step === 0) {
            if (p2 * p4 * p6 !== 0 || p4 * p6 * p8 !== 0) continue;
          } else if (p2 * p4 * p8 !== 0 || p2 * p6 * p8 !== 0) {
            continue;
          }

          toDelete.push(row * mask.width + column);
        }
      }
      if (toDelete.length > 0) {
        changed = true;
        for (const index of toDelete) {
          wire.setBitByIndex(index, 0);
        }
      }
    }
  }

  return wire;
}
