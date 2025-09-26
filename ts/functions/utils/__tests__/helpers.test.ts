import { capitalize, reverseString, isEven, formatCurrency } from "../helpers";

describe('capitalize', () => {
  it('capitalizes first letter and lowercases rest', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  it('handles empty string', () => {
    expect(capitalize('')).toBe('');
  });

  it('handles single character', () => {
    expect(capitalize('a')).toBe('A');
  });

  it('handles already capitalized string', () => {
    expect(capitalize('HELLO')).toBe('Hello');
  });
});

describe('reverseString', () => {
  it('reverses a string', () => {
    expect(reverseString('hello')).toBe('olleh');
  });

  it('handles empty string', () => {
    expect(reverseString('')).toBe('');
  });

  it('handles single character', () => {
    expect(reverseString('a')).toBe('a');
  });
});

describe('isEven', () => {
  it('returns true for even numbers', () => {
    expect(isEven(4)).toBe(true);
    expect(isEven(0)).toBe(true);
    expect(isEven(-2)).toBe(true);
  });

  it('returns false for odd numbers', () => {
    expect(isEven(3)).toBe(false);
    expect(isEven(1)).toBe(false);
    expect(isEven(-1)).toBe(false);
  });
});

describe('formatCurrency', () => {
  it('formats USD currency by default', () => {
    expect(formatCurrency(123.45)).toBe('$123.45');
  });

  it('formats with specified currency', () => {
    expect(formatCurrency(123.45, 'EUR')).toBe('€123.45');
  });

  it('handles zero amount', () => {
    expect(formatCurrency(0)).toBe('$0.00');
  });
});
