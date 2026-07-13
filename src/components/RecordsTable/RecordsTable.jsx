import { memo } from 'react';

function RecordsTable({ columns, records, actions, getRowKey }) {
  return (
    <div className="min-w-0 overflow-x-auto rounded-xl border border-border bg-surface">
      <table className="w-full min-w-[36rem] border-collapse text-[0.8125rem]">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className="whitespace-nowrap border-b border-border px-4 py-3 text-left text-[0.6875rem] font-semibold uppercase tracking-wide text-text-muted"
              >
                {col.label}
              </th>
            ))}
            {actions && (
              <th className="whitespace-nowrap border-b border-border px-4 py-3 text-right text-[0.6875rem] font-semibold uppercase tracking-wide text-text-muted">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr
              key={getRowKey ? getRowKey(record) : record.id}
              className="border-b border-border last:border-b-0 hover:bg-muted"
            >
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 align-middle text-text">
                  {col.render ? col.render(record) : record[col.key]}
                </td>
              ))}
              {actions && (
                <td className="whitespace-nowrap px-4 py-2 text-right">
                  <div className="flex justify-end gap-1">{actions(record)}</div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default memo(RecordsTable);
