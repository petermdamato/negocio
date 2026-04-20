import { useMemo, useState } from 'react';

import {
  computeCostSummary,
  TUITION_TRAJECTORY_INCOME_BRACKETS,
  TUITION_TRAJECTORY_SCHOOLS,
  TUITION_TRAJECTORY_YEARS,
  tuitionTrajectoryToCostProjection,
  type TuitionTrajectoryIncomeBracketId,
  type TuitionTrajectorySchoolId,
} from '@negocio/product-logic';

import styles from './widgets.module.css';

type Props = { className?: string };

const DEFAULT_SCHOOL: TuitionTrajectorySchoolId = 'bu';
const DEFAULT_BRACKET: TuitionTrajectoryIncomeBracketId = 'prefer_all';

export default function TuitionTrajectory({ className }: Props) {
  const [schoolId, setSchoolId] = useState<TuitionTrajectorySchoolId>(DEFAULT_SCHOOL);
  const [incomeBracketId, setIncomeBracketId] =
    useState<TuitionTrajectoryIncomeBracketId>(DEFAULT_BRACKET);

  const projection = useMemo(
    () => tuitionTrajectoryToCostProjection(schoolId, incomeBracketId),
    [schoolId, incomeBracketId],
  );
  const { netPerYear, totalEstimate } = computeCostSummary(projection);

  return (
    <section className={[styles.card, className].filter(Boolean).join(' ')}>
      <h2 className={styles.cardTitle}>Tuition Trajectory</h2>
      <p className={styles.lede}>
        Pick a school and income band to see an illustrative four-year trajectory. School search
        will become a full autocomplete; figures are placeholders until we connect IPEDS / College
        Scorecard-style data.
      </p>

      <div className={styles.field}>
        <label htmlFor="tt-school">Choose school</label>
        <select
          id="tt-school"
          value={schoolId}
          onChange={(e) => setSchoolId(e.target.value as TuitionTrajectorySchoolId)}>
          {TUITION_TRAJECTORY_SCHOOLS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="tt-income">Family income</label>
        <select
          id="tt-income"
          value={incomeBracketId}
          onChange={(e) =>
            setIncomeBracketId(e.target.value as TuitionTrajectoryIncomeBracketId)
          }>
          {TUITION_TRAJECTORY_INCOME_BRACKETS.map((b) => (
            <option key={b.id} value={b.id}>
              {b.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.summary}>
        <span className={styles.summaryLabel}>Illustrative four-year total</span>
        <span className={styles.summaryValue}>${Math.round(totalEstimate).toLocaleString()}</span>
        <span className={styles.summarySub}>
          Estimated net per year (tuition, aid, living): ${Math.round(netPerYear).toLocaleString()}{' '}
          × {projection.years} years
        </span>
        <span className={styles.summarySub}>
          Attendance: <strong>{TUITION_TRAJECTORY_YEARS} years</strong> (fixed for now).
        </span>
      </div>
    </section>
  );
}
