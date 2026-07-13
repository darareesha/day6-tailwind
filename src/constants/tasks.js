import { priorityOptions } from './priority';

export const taskStatusOptions = [
  { value: 'todo', label: 'To do', badgeVariant: 'default' },
  { value: 'in-progress', label: 'In progress', badgeVariant: 'warning' },
  { value: 'done', label: 'Done', badgeVariant: 'success' },
];

export function getTaskStatus(value) {
  return taskStatusOptions.find((option) => option.value === value);
}

export function getTaskValidationRules(assigneeOptions = []) {
  return [
    { name: 'title', label: 'Title', type: 'text', required: true, minLength: 3, maxLength: 80 },
    { name: 'description', label: 'Description', type: 'textarea', required: false, maxLength: 240 },
    { name: 'assigneeId', label: 'Assignee', type: 'select', required: true, options: assigneeOptions },
    { name: 'status', label: 'Status', type: 'select', required: true, options: taskStatusOptions },
    { name: 'priority', label: 'Priority', type: 'select', required: true, options: priorityOptions },
    { name: 'dueDate', label: 'Due date', type: 'text', required: true, minLength: 8 },
  ];
}
