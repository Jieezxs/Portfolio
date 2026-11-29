'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="w-full py-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-5 space-y-6">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide bg-[#f7faff] text-blue-900 dark:bg-[#0e1e47] dark:text-blue-200 border border-slate-300/80 dark:border-blue-700/60 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
          <span>Get in Touch</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
          Contact{' '}
          <span className="block text-blue-700 dark:text-blue-400 mt-1">
            Me
          </span>
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-blue-100/80 leading-relaxed">
          I contact rako dawg kung naa kay kailangan
        </p>

        <div className="space-y-3.5 pt-1">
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
      </div>

      <div className="lg:col-span-7">
        <div className="p-7 sm:p-9 rounded-3xl border border-slate-300/80 dark:border-blue-800/70 bg-[#f6f9fc] dark:bg-[#0b1738]/90 shadow-xs space-y-6">
          <div className="border-b border-slate-200/90 dark:border-blue-800/60 pb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Send a Message
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="name"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-blue-300/80"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-2xl text-sm border border-slate-300/90 dark:border-blue-800/80 bg-[#eef3f9] dark:bg-[#071129] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-blue-300/40 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-blue-300/80"
                >
                  Your Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-2xl text-sm border border-slate-300/90 dark:border-blue-800/80 bg-[#eef3f9] dark:bg-[#071129] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-blue-300/40 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="message"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-blue-300/80"
              >
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full px-4 py-3 rounded-2xl text-sm border border-slate-300/90 dark:border-blue-800/80 bg-[#eef3f9] dark:bg-[#071129] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-blue-300/40 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3 rounded-full text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                Send Message -&gt;
              </button>

              {submitted && (
                <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-300">
                  Message sent! Thank you for reaching out.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}