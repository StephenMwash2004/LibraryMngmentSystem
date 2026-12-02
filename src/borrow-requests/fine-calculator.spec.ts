import { calculateFine } from './fine-calculator.js';

describe('Fine Calculator', () => {
  it('returns zero when returned on time', () => {
    const due = new Date('2026-01-10');

    const returned = new Date('2026-01-10');

    expect(
      calculateFine(due, returned, 10),
    ).toBe(0);
  });

  it('calculates fine for late return', () => {
    const due = new Date('2026-01-10');

    const returned = new Date('2026-01-13');

    expect(
      calculateFine(due, returned, 10),
    ).toBe(30);
  });
});