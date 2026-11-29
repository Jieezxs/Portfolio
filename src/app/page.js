export default function HomePage() {
  return (
    <section className="w-full py-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-5 space-y-7">
        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full text-sm sm:text-base font-medium tracking-wide bg-[#f7faff] text-blue-900 dark:bg-[#0e1e47] dark:text-blue-200 border border-slate-300/80 dark:border-blue-700/60 shadow-xs">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-600 dark:bg-blue-400" />
          <span>Welcome to my Portfolio</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08]">
          Hi, I&apos;m{' '}
          <span className="block text-blue-700 dark:text-blue-400 mt-1.5">
            Benjie Saniel
          </span>
        </h1>
      </div>

      <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end">
        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-12 transition-transform">
          <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full border-4 border-blue-400/80 dark:border-blue-500/80 shadow-[0_0_55px_rgba(59,130,246,0.16)] dark:shadow-[0_0_65px_rgba(59,130,246,0.28)] bg-gradient-to-b from-[#e3edf8] to-[#d6e4f3] dark:from-[#0f204a] dark:to-[#071129] flex items-center justify-center shrink-0 lg:-translate-x-4 transition-transform">
            <span className="text-5xl sm:text-6xl font-extrabold tracking-tight text-blue-800 dark:text-blue-200 select-none">
              Ultima
            </span>
          </div>

          <div className="flex flex-col text-center sm:text-right italic font-semibold text-2xl sm:text-3xl leading-snug text-slate-800 dark:text-blue-100 select-none shrink-0">
            <span>Life is just</span>
            <span className="text-blue-700 dark:text-blue-400">like a code</span>
          </div>
        </div>
      </div>
    </section>
  );
}