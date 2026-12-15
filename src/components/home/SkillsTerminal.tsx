'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { HudLabel } from '@/components/ui/HudLabel';
import { Reveal } from '@/components/ui/Reveal';

const skillGroups = [
  { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
  { label: 'Backend & Data', items: ['Node.js', 'Express', 'PostgreSQL', 'Supabase', 'REST APIs'] },
  { label: 'Infra & QA', items: ['Docker', 'Linux', 'Git', 'QA Automation', 'CI/CD'] },
  { label: 'Outros', items: ['Java', 'Python', 'C++', 'Arduino/ESP32'] },
];

const tabs = ['Todas', ...skillGroups.map((g) => g.label)];

export function SkillsTerminal() {
  const [activeTab, setActiveTab] = useState('Todas');

  const visibleGroups =
    activeTab === 'Todas'
      ? skillGroups
      : skillGroups.filter((g) => g.label === activeTab);

  return (
    <section className="px-6 py-24">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-3">
          <HudLabel>Skills</HudLabel>
          <h2 className="font-display text-3xl font-semibold md:text-4xl">Stack técnico</h2>
        </div>
        <Reveal>
          <div className="glass rounded-xl p-6 font-mono text-sm">
            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-muted">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                <span>
                  jefferson@portfolio:~$ skills --list
                  {activeTab !== 'Todas' ? ` --filter="${activeTab.toLowerCase()}"` : ''}
                </span>
              </div>

              {/* Category tabs */}
              <div className="flex flex-wrap gap-1.5">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`relative rounded-lg px-2.5 py-1 text-xs transition-colors ${
                        isActive ? 'text-white' : 'text-muted hover:text-white/90'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="skillsTabPill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-lg bg-accent/25 border border-accent/40 -z-10"
                        />
                      )}
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {visibleGroups.map((group) => (
                <div key={group.label} className="flex flex-col gap-2">
                  <span className="text-accent">{group.label}</span>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item, idx) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, y: 6 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.28, delay: idx * 0.04 }}
                        className="rounded border border-border px-2.5 py-1 text-xs text-muted hover:border-accent/50 hover:text-white transition-colors"
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
