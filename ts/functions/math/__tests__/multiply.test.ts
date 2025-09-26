import { multiply, divide } from "../multiply";

describe('multiply', () => {
  it('multiplies two numbers', () => {
    expect(multiply(2, 3)).toBe(6);
  });

  it('handles zero multiplication', () => {
    expect(multiply(5, 0)).toBe(0);
  });

  it('handles negative numbers', () => {
    expect(multiply(-2, 3)).toBe(-6);
  });
});

describe('divide', () => {
  it('divides two numbers', () => {
    expect(divide(6, 2)).toBe(3);
  });

  it('throws error when dividing by zero', () => {
    expect(() => divide(5, 0)).toThrow("Division by zero is not allowed");
  });

  it('handles decimal results', () => {
    expect(divide(5, 2)).toBe(2.5);
  });
});
