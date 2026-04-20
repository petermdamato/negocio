export type Skill = { id: number; name: string };

export type Certification = {
  id: number;
  name: string;
  issuer: string | null;
};

export type Experience = {
  id: number;
  title: string;
  company: string;
  start_year: number | null;
  end_year: number | null;
  notes: string | null;
};

export type Pathway = {
  id: number;
  name: string;
  description: string | null;
};

export type School = { id: number; name: string };

export type ApplicationTask = {
  id: number;
  school_id: number;
  title: string;
  done: number;
  due_date: string | null;
  sort_order: number;
};

export type { CostProjection } from '@negocio/product-logic';

export type MockJobRow = {
  id: string;
  title: string;
  wageMedian: number;
  demandIndex: number;
  skillsRequired: string[];
  certsAway: 1 | 2 | 3;
};

export type JobFitSort = 'demand' | 'wage' | 'fit';
