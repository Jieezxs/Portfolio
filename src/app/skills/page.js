export default function SkillsPage() {
  const skills = [
    { name: 'React', code: 'RE', spanClass: 'sm:col-span-2 lg:col-span-2' },
    { name: 'JavaScript', code: 'JS', spanClass: 'sm:col-span-2 lg:col-span-2' },
    { name: 'Tailwind CSS', code: 'TW', spanClass: 'sm:col-span-1 lg:col-span-1' },
    { name: 'MySQL', code: 'MY', spanClass: 'sm:col-span-1 lg:col-span-1' },
    { name: 'C++', code: 'C+', spanClass: 'sm:col-span-1 lg:col-span-1' },
    { name: 'HTML', code: 'HT', spanClass: 'sm:col-span-1 lg:col-span-1' },
    { name: 'CSS', code: 'CS', spanClass: 'sm:col-span-1 lg:col-span-2' },
    { name: 'Firebase', code: 'FB', spanClass: 'sm:col-span-1 lg:col-span-2' },
  ];

  return (
    <section className="w-full py-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-4 space-y-6">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide bg-[#f7faff] text-blue-900 dark:bg-[#0e1e47] dark:text-blue-200 border border-slate-300/80 dark:border-blue-700/60 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
          <span>My Skills</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
          Technologies{' '}
          <span className="block text-blue-700 dark:text-blue-400 mt-1">
            I Work With
          </span>
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-blue-100/80 leading-relaxed">
          Here are some of the tools and technologies I use to build modern applications.
        </p>
      </div>

      <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className={`group p-5 rounded-3xl border border-slate-300/80 dark:border-blue-800/70 bg-[#f6f9fc] dark:bg-[#0b1738]/90 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 dark:hover:border-blue-500 flex items-center gap-3.5 min-w-0 ${skill.spanClass}`}
          >
            <div className="w-11 h-11 shrink-0 rounded-2xl border border-blue-300/80 dark:border-blue-700/70 bg-[#e6effa] dark:bg-[#10224f] text-blue-800 dark:text-blue-300 font-bold text-sm tracking-wider flex items-center justify-center transition-transform duration-200 group-hover:scale-105 select-none">
              {skill.code}
            </div>

            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
              {skill.name}
            </h2>
          </div>
        ))}
      </div>
    </section>
  );
}