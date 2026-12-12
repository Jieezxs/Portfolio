export default function SkillBadge({ skill }) {
  return (
    <div
      className={`group p-5 rounded-3xl border border-slate-300/80 dark:border-blue-800/70 bg-[#f6f9fc] dark:bg-[#0b1738]/90 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 dark:hover:border-blue-500 flex items-center gap-3.5 min-w-0 ${skill.spanClass}`}
    >
      <div className="w-11 h-11 shrink-0 rounded-2xl border border-blue-300/80 dark:border-blue-700/70 bg-[#e6effa] dark:bg-[#10224f] text-blue-800 dark:text-blue-300 font-bold text-sm tracking-wider flex items-center justify-center transition-transform duration-200 group-hover:scale-105 select-none">
        {skill.code}
      </div>

      <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
        {skill.name}
      </h2>
    </div>
  );
}