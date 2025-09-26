import { sum } from "../sum";

describe('sum', () => {
  it('adds two numbers', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('handles zero addition', () => {
    expect(sum(5, 0)).toBe(5);
  });

  it('handles negative numbers', () => {
    expect(sum(-2, 3)).toBe(1);
  });

  it('handles decimal numbers', () => {
    expect(sum(1.5, 2.5)).toBe(4);
  });
});
