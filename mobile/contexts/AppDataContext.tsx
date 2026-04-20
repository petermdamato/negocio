import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

import { DEFAULT_APPLICATION_TASKS, getDatabase } from '@/lib/database';
import type {
  ApplicationTask,
  Certification,
  CostProjection,
  Experience,
  Pathway,
  School,
  Skill,
} from '@/types/domain';

type AppDataContextValue = {
  tick: number;
  refresh: () => void;
  skills: Skill[];
  addSkill: (name: string) => void;
  deleteSkill: (id: number) => void;
  certifications: Certification[];
  addCertification: (name: string, issuer?: string) => void;
  deleteCertification: (id: number) => void;
  experiences: Experience[];
  addExperience: (input: Omit<Experience, 'id'>) => void;
  deleteExperience: (id: number) => void;
  pathways: Pathway[];
  schools: School[];
  tasksForSchool: (schoolId: number) => ApplicationTask[];
  addSchool: (name: string) => void;
  deleteSchool: (id: number) => void;
  toggleTask: (taskId: number, done: boolean) => void;
  getCostProjection: () => CostProjection | null;
  saveCostProjection: (c: CostProjection) => void;
};

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const db = useMemo(() => getDatabase(), []);
  const [tick, setTick] = useState(0);
  const refresh = useCallback(() => setTick((t) => t + 1), []);

  const skills = useMemo(
    () => db.getAllSync<Skill>('SELECT * FROM skill ORDER BY name COLLATE NOCASE'),
    [db, tick],
  );

  const addSkill = useCallback(
    (name: string) => {
      const trimmed = name.trim();
      if (!trimmed) return;
      db.runSync('INSERT OR IGNORE INTO skill (name) VALUES (?)', trimmed);
      refresh();
    },
    [db, refresh],
  );

  const deleteSkill = useCallback(
    (id: number) => {
      db.runSync('DELETE FROM skill WHERE id = ?', id);
      refresh();
    },
    [db, refresh],
  );

  const certifications = useMemo(
    () =>
      db.getAllSync<Certification>(
        'SELECT * FROM certification ORDER BY name COLLATE NOCASE',
      ),
    [db, tick],
  );

  const addCertification = useCallback(
    (name: string, issuer?: string) => {
      const n = name.trim();
      if (!n) return;
      db.runSync('INSERT INTO certification (name, issuer) VALUES (?, ?)', n, issuer ?? null);
      refresh();
    },
    [db, refresh],
  );

  const deleteCertification = useCallback(
    (id: number) => {
      db.runSync('DELETE FROM certification WHERE id = ?', id);
      refresh();
    },
    [db, refresh],
  );

  const experiences = useMemo(
    () => db.getAllSync<Experience>('SELECT * FROM experience ORDER BY id DESC'),
    [db, tick],
  );

  const addExperience = useCallback(
    (input: Omit<Experience, 'id'>) => {
      db.runSync(
        'INSERT INTO experience (title, company, start_year, end_year, notes) VALUES (?, ?, ?, ?, ?)',
        input.title,
        input.company,
        input.start_year,
        input.end_year,
        input.notes,
      );
      refresh();
    },
    [db, refresh],
  );

  const deleteExperience = useCallback(
    (id: number) => {
      db.runSync('DELETE FROM experience WHERE id = ?', id);
      refresh();
    },
    [db, refresh],
  );

  const pathways = useMemo(
    () => db.getAllSync<Pathway>('SELECT * FROM pathway ORDER BY name'),
    [db, tick],
  );

  const schools = useMemo(
    () => db.getAllSync<School>('SELECT * FROM school ORDER BY name'),
    [db, tick],
  );

  const tasksForSchool = useCallback(
    (schoolId: number) =>
      db.getAllSync<ApplicationTask>(
        'SELECT * FROM application_task WHERE school_id = ? ORDER BY sort_order, id',
        schoolId,
      ),
    [db, tick],
  );

  const addSchool = useCallback(
    (name: string) => {
      const n = name.trim();
      if (!n) return;
      const res = db.runSync('INSERT INTO school (name) VALUES (?)', n);
      const schoolId = Number(res.lastInsertRowId);
      DEFAULT_APPLICATION_TASKS.forEach((title, i) => {
        db.runSync(
          'INSERT INTO application_task (school_id, title, done, sort_order) VALUES (?, ?, 0, ?)',
          schoolId,
          title,
          i,
        );
      });
      refresh();
    },
    [db, refresh],
  );

  const deleteSchool = useCallback(
    (id: number) => {
      db.runSync('DELETE FROM application_task WHERE school_id = ?', id);
      db.runSync('DELETE FROM school WHERE id = ?', id);
      refresh();
    },
    [db, refresh],
  );

  const toggleTask = useCallback(
    (taskId: number, done: boolean) => {
      db.runSync('UPDATE application_task SET done = ? WHERE id = ?', done ? 1 : 0, taskId);
      refresh();
    },
    [db, refresh],
  );

  const getCostProjection = useCallback((): CostProjection | null => {
    const row = db.getFirstSync<{ value: string }>(
      "SELECT value FROM kv_store WHERE key = 'cost_projection'",
    );
    if (!row?.value) return null;
    try {
      return JSON.parse(row.value) as CostProjection;
    } catch {
      return null;
    }
  }, [db, tick]);

  const saveCostProjection = useCallback(
    (c: CostProjection) => {
      const json = JSON.stringify(c);
      db.runSync(
        "INSERT INTO kv_store (key, value) VALUES ('cost_projection', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
        json,
      );
      refresh();
    },
    [db, refresh],
  );

  const value = useMemo(
    () => ({
      tick,
      refresh,
      skills,
      addSkill,
      deleteSkill,
      certifications,
      addCertification,
      deleteCertification,
      experiences,
      addExperience,
      deleteExperience,
      pathways,
      schools,
      tasksForSchool,
      addSchool,
      deleteSchool,
      toggleTask,
      getCostProjection,
      saveCostProjection,
    }),
    [
      tick,
      refresh,
      skills,
      addSkill,
      deleteSkill,
      certifications,
      addCertification,
      deleteCertification,
      experiences,
      addExperience,
      deleteExperience,
      pathways,
      schools,
      tasksForSchool,
      addSchool,
      deleteSchool,
      toggleTask,
      getCostProjection,
      saveCostProjection,
    ],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}
