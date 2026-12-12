export default function ProjectCard({ project }) {
  const isExternal = project.href.startsWith('http');

  return (
    <div className="group p-6 rounded-3xl border border-slate-300/80 dark:border-blue-800/70 bg-[#f6f9fc] dark:bg-[#0b1738]/90 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 dark:hover:border-blue-500 flex flex-col justify-between gap-5">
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
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border border-slate-300/90 dark:border-blue-700/70 bg-[#f7faff] dark:bg-[#0c1a3d] text-slate-900 dark:text-white transition-all duration-200 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-[#10224f]"
        >
          <span>View Project</span>
          <span>-&gt;</span>
        </a>
      </div>
    </div>
  );
}