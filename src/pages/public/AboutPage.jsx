import { useState } from 'react';
import { ShieldCheck, Sparkles, Users } from 'lucide-react';

import Card from '../../components/Card/Card';
import Tabs from '../../components/Tabs/Tabs';
import Accordion from '../../components/Accordion/Accordion';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const TABS = [
  { value: 'story', label: 'Our story' },
  { value: 'faq', label: 'FAQ' },
  { value: 'values', label: 'Values' },
];

const FAQ_ITEMS = [
  {
    id: 'shipping',
    title: 'Do you deliver in every city?',
    content: 'Yes, Toy Chest delivers across Pakistan',
  },
  {
    id: 'returns',
    title: "What's your return policy?",
    content: 'Unopened items can be returned within 30 days for a full refund, no questions asked.',
  },
  {
    id: 'safety',
    title: 'Are your toys safety-tested?',
    content: 'Every product we stock meets safety standards before it reaches our shelves.',
  },
  {
    id: 'visit',
    title: 'Can I visit the shop in person?',
    content: "We're online-only for now, but we pop up at local markets a few times a year — follow along for dates.",
  },
];

const VALUES = [
  { icon: Sparkles, title: 'Curated, not crammed', description: 'Every toy earns its shelf space — we say no a lot.' },
  { icon: ShieldCheck, title: 'Safety first', description: 'Materials and construction get checked before we list anything.' },
  { icon: Users, title: 'Family-run', description: 'Founded by two parents who got tired of gimmicky toy aisles.' },
];

export default function AboutPage() {
  useDocumentTitle('About');
  const [activeTab, setActiveTab] = useState(TABS[0].value);

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />

      <div className="text-center">
        <h1 className="text-[1.875rem] font-bold text-text">About Toy Chest</h1>
        <p className="mt-1.5 text-text-secondary">A small toy shop with a big soft spot for good, honest play.</p>
      </div>

      <Tabs tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />

      <div>
        {activeTab === 'story' && (
          <Card>
            <div className="flex flex-col gap-3.5 text-[0.9375rem] leading-relaxed text-text-secondary">
              <p>
                Toy Chest started in a garage in 2021, when two parents got frustrated hunting for toys that felt
                built to last longer than a weekend.
              </p>
              <p>
                What began as a spreadsheet of favorite finds turned into a small shop with a simple rule: if we
                wouldn't hand it to our own kids, we don't sell it.
              </p>
              <p>Today we ship a few hundred orders a week, still reviewed one by one by our tiny team.</p>
            </div>
          </Card>
        )}

        {activeTab === 'faq' && <Accordion items={FAQ_ITEMS} />}

        {activeTab === 'values' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {VALUES.map((value) => (
              <Card key={value.title}>
                <value.icon size={20} className="text-rose-dark" />
                <p className="mt-2 text-[0.9375rem] font-semibold text-text">{value.title}</p>
                <p className="mt-1 text-[0.8125rem] text-text-secondary">{value.description}</p>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
