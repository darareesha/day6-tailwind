import { isRequired, isValidEmail, minLength } from './validators';

export function validateRecord(rules, values) {
  const errors = {};

  rules.forEach((rule) => {
    const value = values[rule.name];

    if (rule.required && !isRequired(value)) {
      errors[rule.name] = `${rule.label} is required`;
      return;
    }

    // Nothing else to check on a field that was left blank and isn't required.
    if (!isRequired(value)) return;

    if (rule.type === 'email' && !isValidEmail(value)) {
      errors[rule.name] = 'Enter a valid email address';
      return;
    }

    if (rule.type === 'text' || rule.type === 'textarea') {
      if (rule.minLength && !minLength(value, rule.minLength)) {
        errors[rule.name] = `${rule.label} must be at least ${rule.minLength} characters`;
        return;
      }
      if (rule.maxLength && String(value).length > rule.maxLength) {
        errors[rule.name] = `${rule.label} must be ${rule.maxLength} characters or fewer`;
        return;
      }
    }

    if (rule.type === 'number') {
      const numeric = Number(value);
      if (value === '' || Number.isNaN(numeric)) {
        errors[rule.name] = `${rule.label} must be a number`;
        return;
      }
      if (rule.min !== undefined && numeric < rule.min) {
        errors[rule.name] = `${rule.label} must be at least ${rule.min}`;
        return;
      }
      if (rule.max !== undefined && numeric > rule.max) {
        errors[rule.name] = `${rule.label} must be ${rule.max} or less`;
        return;
      }
    }

    if (rule.type === 'select' && rule.options) {
      const validValues = rule.options.map((option) => option.value);
      if (!validValues.includes(value)) {
        errors[rule.name] = `Choose a valid ${rule.label.toLowerCase()}`;
      }
    }
  });

  return errors;
}
