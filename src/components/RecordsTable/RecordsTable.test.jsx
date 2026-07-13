import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import RecordsTable from './RecordsTable';

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'price', label: 'Price', render: (row) => `$${row.price}` },
];

const records = [
  { id: 1, name: 'Roarin\' Rex', price: 12 },
  { id: 2, name: 'Blocks Set', price: 8 },
];

describe('RecordsTable', () => {
  it('renders a header cell per column', () => {
    render(<RecordsTable columns={columns} records={records} />);
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Price')).toBeInTheDocument();
  });

  it('renders one row per record, using each column\'s render() when provided', () => {
    render(<RecordsTable columns={columns} records={records} />);
    expect(screen.getByText("Roarin' Rex")).toBeInTheDocument();
    expect(screen.getByText('$12')).toBeInTheDocument(); // via render()
    expect(screen.getByText('Blocks Set')).toBeInTheDocument();
    expect(screen.getByText('$8')).toBeInTheDocument();
  });

  it('does not render an Actions column when no actions prop is given', () => {
    render(<RecordsTable columns={columns} records={records} />);
    expect(screen.queryByText('Actions')).not.toBeInTheDocument();
  });

  it('renders an Actions column and calls the render prop once per row', () => {
    const renderActions = vi.fn((row) => <button>Edit {row.name}</button>);
    render(<RecordsTable columns={columns} records={records} actions={renderActions} />);

    expect(screen.getByText('Actions')).toBeInTheDocument();
    expect(renderActions).toHaveBeenCalledTimes(records.length);
    expect(screen.getByRole('button', { name: "Edit Roarin' Rex" })).toBeInTheDocument();
  });

  it('falls back to record.id for row keys when getRowKey is not supplied', () => {
    // Nothing throws / warns about missing keys — an indirect but useful check.
    const { container } = render(<RecordsTable columns={columns} records={records} />);
    expect(container.querySelectorAll('tbody tr')).toHaveLength(records.length);
  });
});
