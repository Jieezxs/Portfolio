export default function ContactPage() {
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

  return (
    <section className="w-full py-8 max-w-2xl mx-auto">
      <div className="space-y-6">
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
    </section>
  );
}