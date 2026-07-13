import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

import Card from '../components/Card/Card';
import Input from '../components/Input/Input';
import Button from '../components/Button/Button';
import { useForm } from '../hooks/useForm';
import { useAuth } from '../context/AuthContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { isRequired, isValidEmail } from '../utils/validators';

function validateLogin(values) {
  const errors = {};
  if (!isRequired(values.email)) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address';
  }
  if (!isRequired(values.password)) {
    errors.password = 'Password is required';
  }
  return errors;
}

export default function LoginPage() {
  useDocumentTitle('Log in');
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const { values, errors, touched, handleChange, handleBlur, validateAll } = useForm(
    { email: '', password: '' },
    validateLogin
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError(null);
    if (!validateAll()) return;

    setIsSubmitting(true);
    try {
      await login(values.email, values.password);
      const redirectTo = location.state?.from?.pathname || '/dashboard';
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setFormError(err.message || 'Could not log in.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-page p-6">
      <Card className="flex w-full max-w-sm flex-col gap-1">
        <div className="mb-2 flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-rose text-lg" aria-hidden="true">
            🧸
          </span>
          <p className="text-[0.9375rem] font-bold text-text">Toy Chest</p>
        </div>

        <h1 className="text-[1.375rem] font-bold text-text">Dashboard sign in</h1>
        <p className="mb-4 text-sm text-text-secondary">Staff and admin access only.</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <Input
            label="Email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.email ? errors.email : undefined}
            required
          />
          <Input
            label="Password"
            name="password"
            type="password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.password ? errors.password : undefined}
            required
          />

          {formError && <p className="rounded-lg bg-danger-bg px-3 py-2.5 text-[0.8125rem] text-danger-text">{formError}</p>}

          <Button type="submit" loading={isSubmitting} className="w-full">
            Log in
          </Button>
        </form>

        <p className="mt-5 text-xs leading-relaxed text-text-muted">
          Demo: any email from the Users list (e.g. <strong>ali.khaqan@toychest.example</strong>) with password{' '}
          <strong>toychest123</strong>. That account is an <strong>admin</strong>, which also unlocks Dashboard → Settings.
        </p>

        <Link to="/" className="mt-4 inline-block text-[0.8125rem] text-text-secondary no-underline hover:text-rose-dark">
          ← Back to store
        </Link>
      </Card>
    </div>
  );
}
