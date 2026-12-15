import type { CSSProperties } from 'react';
import ActivityTerrain from '@/components/kokonutui/activity-terrain';
import MetricCard from '@/components/kokonutui/metric-card';
import { HudLabel } from '@/components/ui/HudLabel';
import { Reveal } from '@/components/ui/Reveal';
import {
  activityActiveDays,
  activityData,
  activityEndDate,
  activitySegments,
  activityTerrainData,
  activityTotal,
  activityTotals,
} from '@/config/activity';

const terrainPalette = {
  '--terrain-0': 'var(--color-surface-3)',
  '--terrain-1': 'var(--color-accent-muted)',
  '--terrain-2': '#0891b2',
  '--terrain-3': 'var(--color-accent)',
  '--terrain-4': '#a5f3fc',
  '--terrain-accent': 'var(--color-positive)',
  '--terrain-text': 'var(--color-text-subtle)',
} as CSSProperties;

const summary = activityTotals.map((item) => `${item.label} ${item.total}`).join(' · ');

export function DevelopmentActivity() {
  return (
    <section id="atividade" className="px-6 py-24">
      <div className="container mx-auto max-w-6xl">
        <Reveal className="mb-10 flex flex-col gap-3">
          <HudLabel>Atividade</HudLabel>
          <h2 className="font-display text-3xl font-semibold md:text-4xl">Ritmo de desenvolvimento</h2>
          <p className="max-w-2xl text-muted">
            {activityTotal} commits nos últimos seis meses deste repositório, distribuídos em{' '}
            {activityActiveDays} dias ({summary}).
          </p>
        </Reveal>

        <Reveal delay={0.15}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <ActivityTerrain
            className="!max-w-none !border-border !bg-surface !text-text"
            data={activityTerrainData}
            endDate={activityEndDate}
            style={terrainPalette}
            title="Commits por dia"
          />
          <MetricCard
            className="!max-w-none !border-border !bg-surface !text-text"
            data={activityData}
            defaultPeriod={30}
            format="number"
            label="Commits"
            periods={[7, 30, 90]}
            segments={activitySegments}
          />
        </div>
        </Reveal>
      </div>
    </section>
  );
}
