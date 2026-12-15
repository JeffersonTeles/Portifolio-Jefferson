export type ActivityPoint = {
  /** YYYY-MM-DD */
  date: string;
  /** Commits do dia por tipo, na ordem de `activitySegments`. */
  parts: number[];
};

/** Nomes dos segmentos na ordem usada em `parts`. */
export const activitySegments: string[] = ['Feature', 'Correção', 'Docs', 'Manutenção'];

/** Último dia da série. */
export const activityEndDate = '2026-11-05';

const START_DATE = '2026-05-08';
const WINDOW_DAYS = 182;
const DAY_MS = 86_400_000;

/**
 * Commits por dia neste repositório, contados com:
 * `git log --pretty=format:%ad%x09%s --date=short`
 * Tipos: 0 = feat, 1 = fix, 2 = docs, 3 = todo o resto
 * (chore, refactor, style, deploy e mensagens sem prefixo).
 * Datas sem entrada tiveram zero commits.
 */
const commitsByDay: Record<string, number[]> = {
  '2026-10-22': [6, 2, 2, 3],
  '2026-10-20': [1, 1, 0, 0],
  '2026-10-19': [0, 0, 0, 3],
  '2026-09-22': [1, 0, 0, 1],
  '2026-08-25': [5, 1, 0, 1],
  '2026-08-20': [6, 1, 0, 2],
  '2026-08-18': [0, 0, 0, 4],
  '2026-08-17': [0, 0, 0, 2],
  '2026-07-20': [0, 0, 0, 4],
  '2026-07-09': [1, 2, 0, 1],
  '2026-07-07': [0, 1, 0, 0],
  '2026-06-22': [2, 0, 0, 0],
  '2026-06-20': [0, 0, 0, 2],
  '2026-06-19': [3, 2, 0, 25],
  '2026-05-20': [0, 2, 0, 26],
  '2026-05-19': [0, 0, 0, 7],
  '2026-05-13': [11, 2, 0, 1],
};

function toDayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function buildDays(start: string, days: number): ActivityPoint[] {
  const startTime = new Date(`${start}T00:00:00Z`).getTime();
  return Array.from({ length: days }, (_, index) => {
    const date = toDayKey(new Date(startTime + index * DAY_MS));
    return { date, parts: commitsByDay[date] ?? [0, 0, 0, 0] };
  });
}

/** Série diária contínua, da data mais antiga para a mais recente. */
export const activityData: ActivityPoint[] = buildDays(START_DATE, WINDOW_DAYS);

/** Série de commits totais por dia, no formato do `ActivityTerrain`. */
export const activityTerrainData: number[] = activityData.map((day) =>
  day.parts.reduce((sum, count) => sum + count, 0),
);

export const activityTotals = activitySegments.map((label, index) => ({
  label,
  total: activityData.reduce((sum, day) => sum + (day.parts[index] ?? 0), 0),
}));

export const activityTotal = activityTotals.reduce((sum, item) => sum + item.total, 0);

export const activityActiveDays = activityTerrainData.filter((count) => count > 0).length;
