import { priorityOptions } from './priority';

export const roleOptions = [
  { value: 'admin', label: 'Admin', badgeVariant: 'danger' },
  { value: 'manager', label: 'Manager', badgeVariant: 'warning' },
  { value: 'staff', label: 'Staff', badgeVariant: 'default' },
];

export const userStatusOptions = [
  { value: 'active', label: 'Active', badgeVariant: 'success' },
  { value: 'invited', label: 'Invited', badgeVariant: 'info' },
  { value: 'suspended', label: 'Suspended', badgeVariant: 'danger' },
];

export function getRole(value) {
  return roleOptions.find((option) => option.value === value);
}

export function getUserStatus(value) {
  return userStatusOptions.find((option) => option.value === value);
}

export const userValidationRules = [
  { name: 'name', label: 'Name', type: 'text', required: true, minLength: 2, maxLength: 60 },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'role', label: 'Role', type: 'select', required: true, options: roleOptions },
  { name: 'status', label: 'Status', type: 'select', required: true, options: userStatusOptions },
  { name: 'priority', label: 'Priority', type: 'select', required: true, options: priorityOptions },
  { name: 'bio', label: 'Bio', type: 'textarea', required: false, maxLength: 160 },
];
