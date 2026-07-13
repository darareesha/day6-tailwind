import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Badge from './Badge';

describe('Badge', () => {
  it('renders its children', () => {
    render(<Badge>In stock</Badge>);
    expect(screen.getByText('In stock')).toBeInTheDocument();
  });

  it('defaults to the "default" variant when none is given', () => {
    render(<Badge>Default</Badge>);
    expect(screen.getByText('Default').className).toContain('bg-misty');
  });

  it('applies a distinct class list per variant', () => {
    const { rerender } = render(<Badge variant="success">Success</Badge>);
    const successClass = screen.getByText('Success').className;

    rerender(<Badge variant="danger">Danger</Badge>);
    const dangerClass = screen.getByText('Danger').className;

    expect(successClass).not.toBe(dangerClass);
  });
});
