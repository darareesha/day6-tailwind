import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Button from './Button';

describe('Button', () => {
  it('renders its children as the label', () => {
    render(<Button>Save product</Button>);
    expect(screen.getByRole('button', { name: 'Save product' })).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    render(<Button onClick={handleClick}>Click me</Button>);

    await user.click(screen.getByRole('button', { name: 'Click me' }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is disabled and does not fire onClick when disabled=true', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    render(
      <Button onClick={handleClick} disabled>
        Can't click
      </Button>
    );

    const button = screen.getByRole('button', { name: "Can't click" });
    expect(button).toBeDisabled();
    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('is disabled while loading and shows a loading indicator instead of clicking through', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    render(
      <Button onClick={handleClick} loading>
        Save
      </Button>
    );

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('applies a different class list per variant (primary vs danger)', () => {
    const { rerender } = render(<Button variant="primary">A</Button>);
    const primaryClass = screen.getByRole('button').className;

    rerender(<Button variant="danger">A</Button>);
    const dangerClass = screen.getByRole('button').className;

    expect(primaryClass).not.toBe(dangerClass);
  });
});
