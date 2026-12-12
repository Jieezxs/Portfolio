'use client';

import { useState } from 'react';
import SectionHeader from '@/components/SectionHeader';

const contacts = [
  {
    label: 'Personal Email',
    code: 'GM',
    value: 'benjiesaniel03@gmail.com',
    href: 'mailto:benjiesaniel03@gmail.com',
    external: false,
  },
  {
    label: 'School Email',
    code: 'ED',
    value: 'benjie.saniel@hcdc.edu.ph',
    href: 'mailto:benjie.saniel@hcdc.edu.ph',
    external: false,
  },
  {
    label: 'Facebook',
    code: 'FB',
    value: 'facebook.com/Jieezsx',
    href: 'https://www.facebook.com/Jieezsx',
    external: true,
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in all required fields.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setStatus({
      type: 'success',
      text: 'Thank you! Your message has been sent successfully.',
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="w-full py-8 max-w-2xl mx-auto space-y-8">
      <SectionHeader
        badge="Get in Touch"
        title="Contact"
        highlight="Me"
        description="Feel free to reach out if you have questions, project ideas, or collaboration opportunities."
      />

      {/* Existing Contact Links */}
      <div className="space-y-3.5">
        {contacts.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            className="group p-4 rounded-2xl border border-slate-300/80 dark:border-blue-800/70 bg-[#f6f9fc] dark:bg-[#0b1738]/90 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 dark:hover:border-blue-500 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 shrink-0 rounded-xl border border-blue-300/80 dark:border-blue-700/70 bg-[#e6effa] dark:bg-[#10224f] text-blue-800 dark:text-blue-300 font-bold text-xs tracking-wider flex items-center justify-center transition-transform duration-200 group-hover:scale-105 select-none">
                {item.code}
              </div>

              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-blue-300/70">
                  {item.label}
                </p>
                <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate">
                  {item.value}
                </p>
              </div>
            </div>

            <span className="text-xs font-bold text-blue-700 dark:text-blue-400 shrink-0 transition-transform duration-200 group-hover:translate-x-1">
              -&gt;
            </span>
          </a>
        ))}
      </div>

      {/* Required Interactive Contact Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="p-6 rounded-3xl border border-slate-300/80 dark:border-blue-800/70 bg-[#f6f9fc] dark:bg-[#0b1738]/90 shadow-xs space-y-4"
      >
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Send a Message
        </h2>

        {status.text && (
          <div
            className={`p-3.5 rounded-2xl text-xs sm:text-sm font-medium border ${
              status.type === 'error'
                ? 'bg-red-50 text-red-700 border-red-300 dark:bg-red-950/50 dark:text-red-300 dark:border-red-800'
                : 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800'
            }`}
          >
            {status.text}
          </div>
        )}

        <div>
          <label htmlFor="name" className="block text-xs font-medium text-slate-600 dark:text-blue-200/80 mb-1.5">
            Your Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Juan Dela Cruz"
            className="w-full px-4 py-2.5 rounded-xl text-sm border border-slate-300/90 dark:border-blue-700/70 bg-white dark:bg-[#071129] text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-medium text-slate-600 dark:text-blue-200/80 mb-1.5">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="juan@example.com"
            className="w-full px-4 py-2.5 rounded-xl text-sm border border-slate-300/90 dark:border-blue-700/70 bg-white dark:bg-[#071129] text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-medium text-slate-600 dark:text-blue-200/80 mb-1.5">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message here..."
            className="w-full px-4 py-2.5 rounded-xl text-sm border border-slate-300/90 dark:border-blue-700/70 bg-white dark:bg-[#071129] text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full px-5 py-3 rounded-full text-xs sm:text-sm font-semibold bg-slate-900 text-white dark:bg-blue-500 dark:text-white hover:opacity-90 transition-all duration-200 cursor-pointer shadow-sm"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}