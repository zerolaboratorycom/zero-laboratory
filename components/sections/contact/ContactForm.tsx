'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import Button from '@/components/ui/Button';
import { site } from '@/lib/data/site';

const fieldCls =
  'w-full border-2 border-paper/25 bg-transparent px-4 py-3 font-jp text-sm text-paper placeholder:text-paper/30 transition-colors duration-300 ease-lab focus:border-paper focus:outline-none';

/**
 * お問い合わせフォーム (Name / Email / Subject / Message)。
 * 静的サイトのため、送信時はメールソフトを起動して内容を引き継ぎます。
 * Formspree 等の送信サービスへの接続方法は docs/Customize.md を参照。
 */
export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const update =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `お名前: ${form.name}\nメール: ${form.email}\n\n${form.message}`;
    const url = `mailto:${site.contactEmail}?subject=${encodeURIComponent(
      `[ZERO LAB.] ${form.subject}`,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
  };

  return (
    <form onSubmit={submit} className="space-y-4" aria-label="お問い合わせフォーム">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[10px] tracking-[0.25em] text-paper/50">NAME</span>
          <input
            type="text"
            required
            autoComplete="name"
            placeholder="お名前"
            value={form.name}
            onChange={update('name')}
            className={fieldCls}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[10px] tracking-[0.25em] text-paper/50">EMAIL</span>
          <input
            type="email"
            required
            autoComplete="email"
            placeholder="mail@example.com"
            value={form.email}
            onChange={update('email')}
            className={fieldCls}
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-[10px] tracking-[0.25em] text-paper/50">SUBJECT</span>
        <input
          type="text"
          required
          placeholder="出演依頼 / 取材 / その他"
          value={form.subject}
          onChange={update('subject')}
          className={fieldCls}
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[10px] tracking-[0.25em] text-paper/50">MESSAGE</span>
        <textarea
          required
          rows={6}
          placeholder="内容をご記入ください"
          value={form.message}
          onChange={update('message')}
          className={fieldCls}
        />
      </label>
      <Button type="submit" variant="accent" className="w-full md:w-auto">
        <Send size={13} aria-hidden />
        SEND MESSAGE
      </Button>
    </form>
  );
}
