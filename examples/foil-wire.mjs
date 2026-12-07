import { createHash } from 'node:crypto';
import { Mask } from '../lib/index.js';

const smallW = 11;
const smallH = 9;
const plate = new Mask(smallW, smallH);
for (let row = 0; row < smallH; row++) {
  for (let column = 0; column < smallW; column++) {
    if ((row >= 3 && row <= 5) || (column >= 4 && column <= 6)) {
      plate.setBit(column, row, 1);
    }
  }
}
const thin = plate.pullWire();
const lines = [];
for (let row = 0; row < smallH; row++) {
  const cells = [];
  for (let column = 0; column < smallW; column++) {
    cells.push(String(thin.getBit(column, row)));
  }
  lines.push(cells.join(' '));
}
console.log(lines.join('\n'));

const bigW = 40;
const bigH = 28;
const slab = new Mask(bigW, bigH);
for (let row = 0; row < bigH; row++) {
  for (let column = 0; column < bigW; column++) {
    if (row % 8 < 5 || column % 7 < 3) {
      slab.setBit(column, row, 1);
    }
  }
}
const wire = slab.pullWire();
const bytes = Buffer.alloc(bigW * bigH);
for (let row = 0; row < bigH; row++) {
  for (let column = 0; column < bigW; column++) {
    bytes[row * bigW + column] = wire.getBit(column, row);
  }
}
console.log('foil', createHash('sha256').update(bytes).digest('hex'));
