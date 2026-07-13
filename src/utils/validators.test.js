import { describe, it, expect } from 'vitest';
import { isRequired, isValidEmail, minLength, isPositiveNumber, validateProfile, validateProduct } from './validators';

describe('isRequired', () => {
  it('rejects empty, whitespace-only, null and undefined values', () => {
    expect(isRequired('')).toBe(false);
    expect(isRequired('   ')).toBe(false);
    expect(isRequired(null)).toBe(false);
    expect(isRequired(undefined)).toBe(false);
  });

  it('accepts non-empty strings and numbers', () => {
    expect(isRequired('hello')).toBe(true);
    expect(isRequired(0)).toBe(true); // "0" has length > 0 — 0 itself is a valid required value
    expect(isRequired(false)).toBe(true); // same reasoning: "false" is non-empty text
  });
});

describe('isValidEmail', () => {
  it('accepts well-formed emails', () => {
    expect(isValidEmail('jordan.alvarez@toychest.example')).toBe(true);
  });

  it('rejects malformed emails', () => {
    expect(isValidEmail('not-an-email')).toBe(false);
    expect(isValidEmail('missing@domain')).toBe(false);
    expect(isValidEmail('@toychest.example')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });
});

describe('minLength', () => {
  it('checks string length after coercion', () => {
    expect(minLength('abc', 3)).toBe(true);
    expect(minLength('ab', 3)).toBe(false);
    expect(minLength(undefined, 1)).toBe(false);
  });
});

describe('isPositiveNumber', () => {
  it('accepts positive numeric strings and numbers', () => {
    expect(isPositiveNumber('12.5')).toBe(true);
    expect(isPositiveNumber(3)).toBe(true);
  });

  it('rejects zero, negatives, empty string, and non-numeric text', () => {
    expect(isPositiveNumber('0')).toBe(false);
    expect(isPositiveNumber('-5')).toBe(false);
    expect(isPositiveNumber('')).toBe(false);
    expect(isPositiveNumber('abc')).toBe(false);
  });
});

describe('validateProfile', () => {
  it('returns no errors for a valid profile', () => {
    const errors = validateProfile({ name: 'Jordan Alvarez', email: 'jordan@toychest.example', bio: 'Runs the shop.' });
    expect(Object.keys(errors)).toHaveLength(0);
  });

  it('flags a missing name and an invalid email independently', () => {
    const errors = validateProfile({ name: '', email: 'not-an-email', bio: '' });
    expect(errors.name).toBeTruthy();
    expect(errors.email).toBeTruthy();
  });

  it('flags a bio over 160 characters', () => {
    const errors = validateProfile({ name: 'A', email: 'a@b.com', bio: 'x'.repeat(161) });
    expect(errors.bio).toBeTruthy();
  });
});

describe('validateProduct', () => {
  it('requires name, price, category, and at least one tag', () => {
    const errors = validateProduct({ name: '', price: '', category: '', tags: [] });
    expect(errors.name).toBeTruthy();
    expect(errors.price).toBeTruthy();
    expect(errors.category).toBeTruthy();
    expect(errors.tags).toBeTruthy();
  });

  it('rejects a non-positive price even when present', () => {
    const errors = validateProduct({ name: 'Toy', price: '-5', category: 'plush', tags: ['soft'] });
    expect(errors.price).toBeTruthy();
  });

  it('passes for a fully valid product', () => {
    const errors = validateProduct({ name: 'Toy', price: '19.99', category: 'plush', tags: ['soft'] });
    expect(Object.keys(errors)).toHaveLength(0);
  });
});
