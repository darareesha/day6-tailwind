import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';

import Card from '../../components/Card/Card';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import Avatar from '../../components/Avatar/Avatar';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageContainer from '../../components/PageContainer/PageContainer';
import { useForm } from '../../hooks/useForm';
import { useToast } from '../../hooks/useToast';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { validateProfile } from '../../utils/validators';
import { cn } from '../../utils/classNames';

const BIO_MAX_LENGTH = 160;

export default function ProfilePage() {
  useDocumentTitle('Profile');
  const { user, updateUser } = useOutletContext();

  const { values, errors, touched, handleChange, handleBlur, validateAll } = useForm(
    { name: user.name, email: user.email, bio: user.bio || '', notifications: true },
    validateProfile
  );
  const [isSaving, setIsSaving] = useState(false);
  const { showToast } = useToast();

  const bioLength = values.bio.length;
  const bioIsOverLimit = bioLength > BIO_MAX_LENGTH;

  async function handleSubmit(event) {
    event.preventDefault();
    const isValid = validateAll();
    if (!isValid) return;

    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 700)); // simulate a save
    updateUser({ name: values.name, email: values.email, bio: values.bio });
    setIsSaving(false);
    showToast('Profile updated', 'success');
  }

  return (
    <PageContainer className="max-w-2xl">
      <Breadcrumbs items={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Profile' }]} />

      <div>
        <h1 className="mb-1 text-[1.875rem] font-bold text-text">Your profile</h1>
        <p className="text-text-secondary">This is what teammates see when you make changes in the dashboard.</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
          <div className="flex items-center gap-4">
            <Avatar name={values.name} size="xl" />
            <div>
              <p className="text-sm font-medium text-text">{values.name || 'Your name'}</p>
              <p className="text-xs text-text-muted">Initials are generated automatically from your name.</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Full name" name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} error={touched.name ? errors.name : undefined} required />
            <Input label="Email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={touched.email ? errors.email : undefined} required />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="bio" className="text-sm font-medium text-text">
              Bio
            </label>
            <textarea
              id="bio"
              name="bio"
              rows={3}
              value={values.bio}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full resize-y rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-text focus:outline-none focus:border-rose focus:ring-[3px] focus:ring-rose/15"
            />
            <p className={cn('text-xs text-text-muted', bioIsOverLimit && 'text-danger')}>
              {bioLength}/{BIO_MAX_LENGTH} characters
            </p>
          </div>

          <label className="flex items-center gap-2 text-sm text-text-secondary">
            <input
              type="checkbox"
              name="notifications"
              checked={values.notifications}
              onChange={handleChange}
              className="h-4 w-4 accent-rose"
            />
            Email me about product updates
          </label>

          <div>
            <Button type="submit" loading={isSaving}>
              Save changes
            </Button>
          </div>
        </form>
      </Card>
    </PageContainer>
  );
}
