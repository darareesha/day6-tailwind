import { describe, it, expect } from 'vitest';
import { validateRecord } from './validateRecord';

const RULES = [
  { name: 'title', label: 'Title', required: true, type: 'text', minLength: 2, maxLength: 20 },
  { name: 'email', label: 'Email', required: true, type: 'email' },
  { name: 'age', label: 'Age', type: 'number', min: 0, max: 120 },
  { name: 'role', label: 'Role', required: true, type: 'select', options: [{ value: 'admin' }, { value: 'staff' }] },
];

describe('validateRecord', () => {
  it('returns no errors for fully valid values', () => {
    const errors = validateRecord(RULES, { title: 'Valid title', email: 'a@b.com', age: '30', role: 'admin' });
    expect(Object.keys(errors)).toHaveLength(0);
  });

  it('flags missing required fields by name', () => {
    const errors = validateRecord(RULES, { title: '', email: '', age: '', role: '' });
    expect(errors.title).toBe('Title is required');
    expect(errors.email).toBe('Email is required');
    expect(errors.role).toBe('Role is required');
  });

  it('does not flag an optional field (age) when left blank', () => {
    const errors = validateRecord(RULES, { title: 'ok title', email: 'a@b.com', age: '', role: 'admin' });
    expect(errors.age).toBeUndefined();
  });

  it('enforces minLength/maxLength on text fields', () => {
    const tooShort = validateRecord(RULES, { title: 'a', email: 'a@b.com', age: '', role: 'admin' });
    expect(tooShort.title).toContain('at least');

    const tooLong = validateRecord(RULES, { title: 'x'.repeat(21), email: 'a@b.com', age: '', role: 'admin' });
    expect(tooLong.title).toContain('or fewer');
  });

  it('rejects a malformed email', () => {
    const errors = validateRecord(RULES, { title: 'ok', email: 'not-an-email', age: '', role: 'admin' });
    expect(errors.email).toBe('Enter a valid email address');
  });

  it('enforces min/max bounds on number fields', () => {
    const tooLow = validateRecord(RULES, { title: 'ok', email: 'a@b.com', age: '-1', role: 'admin' });
    expect(tooLow.age).toContain('at least');

    const tooHigh = validateRecord(RULES, { title: 'ok', email: 'a@b.com', age: '200', role: 'admin' });
    expect(tooHigh.age).toContain('or less');
  });

  it('rejects a select value outside the allowed options', () => {
    const errors = validateRecord(RULES, { title: 'ok', email: 'a@b.com', age: '', role: 'ceo' });
    expect(errors.role).toContain('Choose a valid');
  });
});
