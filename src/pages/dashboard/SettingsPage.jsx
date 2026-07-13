import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';

import Card from '../../components/Card/Card';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageContainer from '../../components/PageContainer/PageContainer';
import { useForm } from '../../hooks/useForm';
import { useToast } from '../../hooks/useToast';
import { useTheme } from '../../context/ThemeContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { cn } from '../../utils/classNames';

const CURRENCIES = ['PKR', 'USD', 'CAD', 'EUR', 'GBP'];
const PAGE_SIZES = [6, 12, 24];

function validateSettings(values) {
  const errors = {};
  if (!values.storeName || !values.storeName.trim()) {
    errors.storeName = 'Store name is required';
  }
  return errors;
}

export default function SettingsPage() {
  useDocumentTitle('Settings');
  const { settings, updateSettings } = useOutletContext();
  const { isDark, setIsDark } = useTheme();
  const { showToast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const { values, errors, touched, handleChange, handleBlur, validateAll } = useForm(settings, validateSettings);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validateAll()) return;

    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    updateSettings({
      storeName: values.storeName,
      currency: values.currency,
      itemsPerPage: Number(values.itemsPerPage),
      emailNotifications: Boolean(values.emailNotifications),
    });
    setIsSaving(false);
    showToast('Settings saved', 'success');
  }

  return (
    <PageContainer className="max-w-xl">
      <Breadcrumbs items={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Settings' }]} />

      <div>
        <h1 className="text-2xl font-bold text-text">Store settings</h1>
        <p className="mt-1 text-text-secondary">These preferences apply across the whole dashboard.</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
          <Input
            label="Store name"
            name="storeName"
            value={values.storeName}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.storeName ? errors.storeName : undefined}
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="currency" className="text-sm font-medium text-text">
                Currency
              </label>
              <select
                id="currency"
                name="currency"
                value={values.currency}
                onChange={handleChange}
                className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text focus:outline-none focus:border-rose focus:ring-[3px] focus:ring-rose/15"
              >
                {CURRENCIES.map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="itemsPerPage" className="text-sm font-medium text-text">
                Default results per page
              </label>
              <select
                id="itemsPerPage"
                name="itemsPerPage"
                value={values.itemsPerPage}
                onChange={handleChange}
                className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text focus:outline-none focus:border-rose focus:ring-[3px] focus:ring-rose/15"
              >
                {PAGE_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-text-secondary">
            <input
              type="checkbox"
              name="emailNotifications"
              checked={values.emailNotifications}
              onChange={handleChange}
              className="h-4 w-4 accent-rose"
            />
            Email the team about low-stock alerts
          </label>

          <div className="flex flex-col gap-1.5">
            <p className="text-sm font-medium text-text">Appearance</p>
            <div className="inline-flex w-fit overflow-hidden rounded-lg border border-border text-[0.8125rem]">
              <button
                type="button"
                onClick={() => setIsDark(false)}
                className={cn(
                  'flex items-center gap-1.5 border-none bg-transparent px-3.5 py-2 text-text-secondary transition-colors duration-150 hover:bg-muted',
                  !isDark && 'bg-rose text-white hover:bg-rose'
                )}
              >
                <Sun size={14} /> Light
              </button>
              <button
                type="button"
                onClick={() => setIsDark(true)}
                className={cn(
                  'flex items-center gap-1.5 border-none bg-transparent px-3.5 py-2 text-text-secondary transition-colors duration-150 hover:bg-muted',
                  isDark && 'bg-rose text-white hover:bg-rose'
                )}
              >
                <Moon size={14} /> Dark
              </button>
            </div>
          </div>

          <div>
            <Button type="submit" loading={isSaving}>
              Save settings
            </Button>
          </div>
        </form>
      </Card>
    </PageContainer>
  );
}
