import type { JobFitSort, MockJobRow } from '@/types/domain';

export const MOCK_JOBS: MockJobRow[] = [
  {
    id: '1',
    title: 'Software Engineer',
    wageMedian: 112000,
    demandIndex: 91,
    skillsRequired: ['JavaScript', 'React', 'SQL'],
    certsAway: 1,
  },
  {
    id: '2',
    title: 'Data Analyst',
    wageMedian: 78000,
    demandIndex: 84,
    skillsRequired: ['SQL', 'Python', 'Statistics'],
    certsAway: 2,
  },
  {
    id: '3',
    title: 'UX Designer',
    wageMedian: 88000,
    demandIndex: 72,
    skillsRequired: ['Figma', 'User research', 'Prototyping'],
    certsAway: 2,
  },
  {
    id: '4',
    title: 'Clinical Research Associate',
    wageMedian: 82000,
    demandIndex: 68,
    skillsRequired: ['GCP', 'Regulatory writing', 'Data collection'],
    certsAway: 3,
  },
  {
    id: '5',
    title: 'Electrician (Journeyman)',
    wageMedian: 62000,
    demandIndex: 79,
    skillsRequired: ['NEC codes', 'Blueprint reading', 'Safety'],
    certsAway: 3,
  },
  {
    id: '6',
    title: 'Product Manager',
    wageMedian: 125000,
    demandIndex: 76,
    skillsRequired: ['Roadmapping', 'SQL', 'Stakeholder management'],
    certsAway: 1,
  },
];

export type EnrichedJob = MockJobRow & { fit: number };

export function fitScore(userSkillNames: string[], job: MockJobRow): number {
  const set = new Set(userSkillNames.map((s) => s.toLowerCase().trim()));
  if (job.skillsRequired.length === 0) return 0;
  const matched = job.skillsRequired.filter((r) => set.has(r.toLowerCase())).length;
  return Math.round((matched / job.skillsRequired.length) * 100);
}

export function enrichJobs(userSkillNames: string[]): EnrichedJob[] {
  return MOCK_JOBS.map((j) => ({ ...j, fit: fitScore(userSkillNames, j) }));
}

export function filterBySkillsDistance(jobs: EnrichedJob[], maxAway: 1 | 2 | 3): EnrichedJob[] {
  return jobs.filter((j) => j.certsAway <= maxAway);
}

export function sortEnrichedJobs(jobs: EnrichedJob[], sort: JobFitSort): EnrichedJob[] {
  const copy = [...jobs];
  copy.sort((a, b) => {
    if (sort === 'demand') return b.demandIndex - a.demandIndex;
    if (sort === 'wage') return b.wageMedian - a.wageMedian;
    return b.fit - a.fit;
  });
  return copy;
}
