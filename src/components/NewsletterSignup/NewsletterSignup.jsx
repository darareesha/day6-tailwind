import { useState } from 'react';
import Input from '../Input/Input';
import Button from '../Button/Button';
import { useToast } from '../../hooks/useToast';
import { isRequired, isValidEmail } from '../../utils/validators';

const IMAGE_SRC = '/images/newsletter-illustration.webp';

function validate(values) {
  const errors = {};
  if (!isRequired(values.email)) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address';
  }
  return errors;
}

export default function NewsletterSignup() {
  const { showToast } = useToast();
  const [values, setValues] = useState({ firstName: '', email: '', mobile: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 500)); // simulated — no real newsletter backend yet
    setIsSubmitting(false);
    showToast(`Thanks${values.firstName ? `, ${values.firstName}` : ''}! You're on the list.`, 'success');
    setValues({ firstName: '', email: '', mobile: '' });
  }

  return (
    <section className="overflow-hidden rounded-3xl bg-blush">
      <img
        src={IMAGE_SRC}
        alt="A cozy playroom shelf full of Toy Chest favorites"
        className="h-auto w-full"
      />

      <div className="flex flex-col items-center gap-6 px-6 py-10 text-center sm:px-10">
        <h2 className="text-2xl font-bold text-rose-contrast sm:text-3xl">Be in the know with Toy Chest</h2>

        <form onSubmit={handleSubmit} noValidate className="flex w-full max-w-3xl flex-col items-center gap-4">
          <div className="grid w-full gap-4 sm:grid-cols-3">
            <Input
              label="First name"
              name="firstName"
              value={values.firstName}
              onChange={handleChange}
              containerClassName="text-left"
            />
            <Input
              label="Email address"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              error={errors.email}
              containerClassName="text-left"
              required
            />
            <Input
              label="Mobile number"
              name="mobile"
              type="tel"
              value={values.mobile}
              onChange={handleChange}
              containerClassName="text-left"
            />
          </div>

          <Button type="submit" loading={isSubmitting} size="lg">
            Submit
          </Button>
        </form>
      </div>
    </section>
  );
}