export default function SectionHeader({ badge, title, highlight, description }) {
  return (
    <div className="space-y-4">
      <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide bg-[#f7faff] text-blue-900 dark:bg-[#0e1e47] dark:text-blue-200 border border-slate-300/80 dark:border-blue-700/60 shadow-xs">
        <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
        <span>{badge}</span>
      </div>

      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
        {title}{' '}
        {highlight && (
          <span className="block text-blue-700 dark:text-blue-400 mt-1">
            {highlight}
          </span>
        )}
      </h1>

      {description && (
        <p className="text-sm sm:text-base text-slate-600 dark:text-blue-100/80 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
