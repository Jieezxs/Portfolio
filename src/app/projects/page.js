export default function ProjectsPage() {
  const projects = [
    {
      title: 'LexiLens',
      banner: 'LEXILENS',
      description: 'Translate and detect text using camera.',
      stack: 'JavaScript · Firebase',
      href: 'https://github.com/Jieezxs/LexiLens',
    },
    {
      title: 'Task Tracker',
      banner: 'TASK TRACKER',
      description: 'Manage your tasks easily.',
      stack: 'JavaScript · Tailwind CSS',
      href: 'https://tasktracker-flame-kappa.vercel.app/',
    },
    {
      title: 'Portfolio Website',
      banner: 'PORTFOLIO WEBSITE',
      description: 'My personal portfolio website.',
      stack: 'React · Next.js',
      href: 'https://portfolio-1-tawny-kappa.vercel.app/contact',
    },
    {
      title: 'Holy Cross of Davao College',
      banner: 'HOLY CROSS OF DAVAO COLLEGE',
      description: 'Academic web project built for coursework.',
      stack: 'HTML · CSS · JS',
      href: 'https://project1-azure-gamma.vercel.app/',
    },
    {
      title: 'Ecommerce',
      banner: 'ECOMMERCE',
      description: 'Online storefront web application with product browsing.',
      stack: 'HTML · CSS · JS',
      href: 'https://pt-project-onts.vercel.app/',
    },
    {
      title: 'Calculator',
      banner: 'CALCULATOR',
      description: 'Console arithmetic calculator built with core programming logic.',
      stack: 'C++',
      href: 'https://github.com/Jieezxs/Calculator',
    },
  ];

  return (
    <section className="w-full py-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-4 space-y-6">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide bg-[#f7faff] text-blue-900 dark:bg-[#0e1e47] dark:text-blue-200 border border-slate-300/80 dark:border-blue-700/60 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
          <span>My Projects</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
          Featured{' '}
          <span className="block text-blue-700 dark:text-blue-400 mt-1">
            Projects
          </span>
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-blue-100/80 leading-relaxed">
          Some of my recent work and personal projects.
        </p>
      </div>

      <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group p-6 rounded-3xl border border-slate-300/80 dark:border-blue-800/70 bg-[#f6f9fc] dark:bg-[#0b1738]/90 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 dark:hover:border-blue-500 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="h-32 rounded-2xl border border-blue-300/60 dark:border-blue-800/60 bg-gradient-to-br from-[#e3edf8] to-[#d6e4f3] dark:from-[#0f204a] dark:to-[#071129] flex items-center justify-center px-4 text-center">
                <span className="text-xs sm:text-sm font-extrabold tracking-widest uppercase text-blue-800 dark:text-blue-300 select-none">
                  {project.banner}
                </span>
              </div>

              <div className="space-y-1.5 text-center">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-blue-200/75 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-center">
              <p className="text-xs sm:text-sm font-semibold text-blue-700 dark:text-blue-400">
                {project.stack}
              </p>

              <a
                href={project.href}
                target={project.href.startsWith('http') ? '_blank' : undefined}
                rel={project.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border border-slate-300/90 dark:border-blue-700/70 bg-[#f7faff] dark:bg-[#0c1a3d] text-slate-900 dark:text-white transition-all duration-200 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-[#10224f]"
              >
                <span>View Project</span>
                <span>-&gt;</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}