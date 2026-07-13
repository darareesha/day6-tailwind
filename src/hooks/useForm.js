import { useState } from 'react';

export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    if (validate) setErrors(validate(values));
  }

  /** Validates every field at once (used on submit) and returns whether the form is valid. */
  function validateAll() {
    const validationErrors = validate ? validate(values) : {};
    setErrors(validationErrors);
    setTouched(
      Object.keys(values).reduce((acc, key) => {
        acc[key] = true;
        return acc;
      }, {})
    );
    return Object.keys(validationErrors).length === 0;
  }

  function reset() {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }

  return { values, errors, touched, handleChange, handleBlur, validateAll, reset, setValues };
}
