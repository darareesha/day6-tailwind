
export function isRequired(value) {
  return value !== undefined && value !== null && String(value).trim().length > 0;
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || ''));
}

export function minLength(value, length) {
  return String(value || '').length >= length;
}

export function isPositiveNumber(value) {
  return value !== '' && !Number.isNaN(Number(value)) && Number(value) > 0;
}

export function validateProfile(values) {
  const errors = {};
  if (!isRequired(values.name)) {
    errors.name = 'Name is required';
  }

  if (!isRequired(values.email)) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address';
  }

  if (values.bio && values.bio.length > 160) {
    errors.bio = 'Bio must be 160 characters or fewer';
  }

  return errors;
}

export function validateProduct(values) {
  const errors = {};
  if (!isRequired(values.name)) {
    errors.name = 'Product name is required';
  }

  if (!isRequired(values.price)) {
    errors.price = 'Price is required';
  } else if (!isPositiveNumber(values.price)) {
    errors.price = 'Price must be a positive number';
  }

  if (!isRequired(values.category)) {
    errors.category = 'Choose a category';
  }

  if (!values.tags || values.tags.length === 0) {
    errors.tags = 'Add at least one tag';
  }

  return errors;
}
