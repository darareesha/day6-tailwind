import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EmptyState from './EmptyState';

describe('EmptyState', () => {
  it('renders the "no-data" defaults when no variant is given', () => {
    render(<EmptyState />);
    expect(screen.getByText('Nothing here yet')).toBeInTheDocument();
  });

  it('renders "no-results" defaults and a working Clear filters action', async () => {
    const onClearFilters = vi.fn();
    const user = userEvent.setup();
    render(<EmptyState variant="no-results" onClearFilters={onClearFilters} />);

    expect(screen.getByText('No matches found')).toBeInTheDocument();
    const clearButton = screen.getByRole('button', { name: 'Clear filters' });
    await user.click(clearButton);
    expect(onClearFilters).toHaveBeenCalledTimes(1);
  });

  it('does not render a Clear filters button when onClearFilters is not supplied', () => {
    render(<EmptyState variant="no-results" />);
    expect(screen.queryByRole('button', { name: 'Clear filters' })).not.toBeInTheDocument();
  });

  it('renders the "unauthorized" variant with a custom description', () => {
    render(<EmptyState variant="unauthorized" description="You need admin access for this page." />);
    expect(screen.getByText("You don't have access")).toBeInTheDocument();
    expect(screen.getByText('You need admin access for this page.')).toBeInTheDocument();
  });

  it('lets title/description/icon override the variant defaults', () => {
    render(<EmptyState variant="no-data" title="Custom title" icon="🎈" />);
    expect(screen.getByText('Custom title')).toBeInTheDocument();
    expect(screen.getByText('🎈')).toBeInTheDocument();
  });
});
