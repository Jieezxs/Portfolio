import { skills } from '@/data/skills';
import SkillBadge from '@/components/SkillBadge';
import SectionHeader from '@/components/SectionHeader';

export default function SkillsPage() {
  return (
    <section className="w-full py-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-4 space-y-6">
        <SectionHeader
          badge="My Skills"
          title="Technologies"
          highlight="I Work With"
          description="Here are some of the tools and technologies I use to build modern applications."
        />

        <div className="pt-2">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-slate-900 text-white dark:bg-blue-500 dark:text-white hover:opacity-90 transition-all duration-200 shadow-sm"
          >
            <span>View / Download Resume</span>
            <span>-&gt;</span>
          </a>
        </div>
      </div>

      <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {skills.map((skill) => (
          <SkillBadge key={skill.id} skill={skill} />
        ))}
      </div>
    </section>
  );
}