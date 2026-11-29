export default function AboutPage() {
  return (
    <section className="w-full py-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-5 space-y-6">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide bg-[#f7faff] text-blue-900 dark:bg-[#0e1e47] dark:text-blue-200 border border-slate-300/80 dark:border-blue-700/60 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
          <span>About Me</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
          Let Me Introduce{' '}
          <span className="block text-blue-700 dark:text-blue-400 mt-1">
            Myself
          </span>
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-blue-100/80 leading-relaxed">
          I&apos;m <span className="font-semibold text-slate-900 dark:text-white">Benjie Saniel</span>. I am a student who is currently learning the basics of programming languages. I am interested in learning how to write code, create applications, and improve my programming skills. I enjoy learning new things and exploring technology. My goal is to become a skilled programmer in the future.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <span className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#f7faff] text-blue-800 dark:bg-[#0c1a3d] dark:text-blue-300 border border-slate-300/80 dark:border-blue-700/60">
            Hard Working
          </span>
          <span className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#f7faff] text-blue-800 dark:bg-[#0c1a3d] dark:text-blue-300 border border-slate-300/80 dark:border-blue-700/60">
            Supportive
          </span>
          <span className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#f7faff] text-blue-800 dark:bg-[#0c1a3d] dark:text-blue-300 border border-slate-300/80 dark:border-blue-700/60">
            Teamwork
          </span>
        </div>
      </div>

      <div className="lg:col-span-4 flex items-center justify-center py-6">
        <div className="relative w-64 h-72 sm:w-72 sm:h-80 flex items-center justify-center group">
          <div className="absolute inset-0 rounded-3xl border border-blue-400/50 dark:border-blue-500/40 bg-[#dde8f6]/70 dark:bg-[#0b193d]/60 -rotate-6 transition-transform duration-300 group-hover:-rotate-8" />
          <div className="absolute inset-0 rounded-3xl border border-blue-400/60 dark:border-blue-400/40 bg-[#e6effa]/80 dark:bg-[#0d1f4a]/70 rotate-3 transition-transform duration-300 group-hover:rotate-6" />
          <div className="relative w-full h-full rounded-3xl border-2 border-blue-400/80 dark:border-blue-500/80 shadow-[0_0_55px_rgba(59,130,246,0.16)] dark:shadow-[0_0_65px_rgba(59,130,246,0.28)] bg-gradient-to-b from-[#eef4fc] to-[#dce8f7] dark:from-[#10224f] dark:to-[#071129] flex flex-col items-center justify-center gap-3 p-6 text-center">
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-blue-100/80 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 border border-blue-300/60 dark:border-blue-700/60">
              Ultima
            </span>
            <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-blue-800 dark:text-blue-200 select-none">
              Profile
            </span>
            <span className="text-xs sm:text-sm italic font-medium text-slate-600 dark:text-blue-300/80">
              Life is just like a code
            </span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-3 space-y-4">
        <div className="p-4 sm:p-5 rounded-2xl border border-slate-300/80 dark:border-blue-800/70 bg-[#f6f9fc] dark:bg-[#0b1738]/90 shadow-xs">
          <p className="text-xs text-slate-500 dark:text-blue-300/70">Name</p>
          <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-0.5">
            Benjie Saniel
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl border border-slate-300/80 dark:border-blue-800/70 bg-[#f6f9fc] dark:bg-[#0b1738]/90 shadow-xs">
          <p className="text-xs text-slate-500 dark:text-blue-300/70">Age</p>
          <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-0.5">
            19 Years Old
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl border border-slate-300/80 dark:border-blue-800/70 bg-[#f6f9fc] dark:bg-[#0b1738]/90 shadow-xs">
          <p className="text-xs text-slate-500 dark:text-blue-300/70">Location</p>
          <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-0.5">
            Tibungco
          </p>
          <p className="text-xs text-slate-600 dark:text-blue-200/75 mt-0.5">
            Davao City, Philippines
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl border border-slate-300/80 dark:border-blue-800/70 bg-[#f6f9fc] dark:bg-[#0b1738]/90 shadow-xs">
          <p className="text-xs text-slate-500 dark:text-blue-300/70">Education</p>
          <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-0.5">
            BSIT
          </p>
          <p className="text-xs text-slate-600 dark:text-blue-200/75 mt-0.5">
            Bachelor of Science in Information Technology
          </p>
        </div>
      </div>
    </section>
  );
}