
export const priorityOptions = [
  { value: 'low', label: 'Low', badgeVariant: 'default' },
  { value: 'medium', label: 'Medium', badgeVariant: 'warning' },
  { value: 'high', label: 'High', badgeVariant: 'danger' },
];

export function getPriority(value) {
  return priorityOptions.find((option) => option.value === value);
}
