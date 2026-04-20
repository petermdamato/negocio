import { useMemo, useState } from 'react';

import {
  applyNegotiationPreset,
  parseOptionalSalaryString,
  parseSalaryString,
  suggestAsk,
} from '@negocio/product-logic';

import styles from './widgets.module.css';

type Props = { className?: string };

export default function NegotiationCalculator({ className }: Props) {
  const [floor, setFloor] = useState('85000');
  const [ask, setAsk] = useState('102000');
  const [counter, setCounter] = useState('95000');
  const [emailSnippet, setEmailSnippet] = useState('');

  const floorN = parseSalaryString(floor);
  const askN = parseSalaryString(ask);
  const counterN = useMemo(() => parseOptionalSalaryString(counter), [counter]);
  const tip = useMemo(() => suggestAsk(floorN, askN, counterN), [floorN, askN, counterN]);

  return (
    <section className={[styles.card, className].filter(Boolean).join(' ')}>
      <h2 className={styles.cardTitle}>Live negotiation helper</h2>
      <p className={styles.lede}>
        Same coaching line and quick presets as the mobile job-seeking tool. For your notes only —
        not legal or compensation advice.
      </p>
      <div className={styles.field}>
        <label htmlFor="neg-floor">Walk-away floor ($/yr)</label>
        <input
          id="neg-floor"
          className={styles.bigInput}
          type="text"
          inputMode="decimal"
          value={floor}
          onChange={(e) => setFloor(e.target.value)}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="neg-ask">Your current ask ($/yr)</label>
        <input
          id="neg-ask"
          className={styles.bigInput}
          type="text"
          inputMode="decimal"
          value={ask}
          onChange={(e) => setAsk(e.target.value)}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="neg-counter">Their latest number (optional)</label>
        <input
          id="neg-counter"
          className={styles.bigInput}
          type="text"
          inputMode="decimal"
          value={counter}
          onChange={(e) => setCounter(e.target.value)}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="neg-email">Email / thread snippet (optional)</label>
        <textarea
          id="neg-email"
          rows={4}
          value={emailSnippet}
          onChange={(e) => setEmailSnippet(e.target.value)}
          placeholder="Paste text for your own reference…"
        />
      </div>
      <div className={styles.presets}>
        <button type="button" onClick={() => setAsk(String(applyNegotiationPreset(askN, counterN, 'bump_2k')))}>
          +$2k bump
        </button>
        <button type="button" onClick={() => setAsk(String(applyNegotiationPreset(askN, counterN, 'bump_5k')))}>
          +$5k bump
        </button>
        <button
          type="button"
          onClick={() => setAsk(String(applyNegotiationPreset(askN, counterN, 'match_bonus')))}>
          Match + bonus ask
        </button>
      </div>
      <div className={styles.coach}>
        <span className={styles.coachLabel}>Live readout</span>
        <p className={styles.coachBody}>{tip}</p>
      </div>
    </section>
  );
}
