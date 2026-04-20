import TuitionTrajectory from './components/TuitionTrajectory';
import EarlyAccessForm from './components/EarlyAccessForm';
import NegotiationCalculator from './components/NegotiationCalculator';
import widgetStyles from './components/widgets.module.css';

import styles from './App.module.css';

export default function App() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <p className={styles.kicker}>Negocio</p>
            <h1 className={styles.title}>
              Decisions you make now on education and work affect your life for decades.
            </h1>
            <p className={styles.sub}>
              Negocio helps you look at your entire education-to-career trajectory to set you up
              for financial success, no matter your path.
            </p>
          </div>
          <div className={styles.heroArt}>
            <img src="/mascot_.png" alt="Negosh" width={160} height={160} />
          </div>
        </div>
      </header>

      <div className={styles.layout}>
        <div className={styles.primaryCol}>
          <section className={styles.statsBand} aria-labelledby="why-stats">
            <h2 id="why-stats" className={styles.statsHeading}>
              Why the details matter
            </h2>

            <article className={styles.statBlock}>
              <p className={styles.statLead}>
                Where you go to college can shift your earnings by tens of thousands. The standard
                deviation can be $16,000 a year — adding up to a difference of $640,000 in career
                earnings you could miss if you go to a school that doesn&apos;t effectively serve its
                students.
              </p>
              <p className={styles.citation}>
                Chetty, Raj, et al. &ldquo;Mobility Report Cards: The Role of Colleges in
                Intergenerational Mobility.&rdquo; <em>National Bureau of Economic Research</em>, Jan.
                2017.
              </p>
            </article>

            <article className={styles.statBlock}>
              <p className={styles.statLead}>
                Collecting the wrong credentials won&apos;t boost your wages, but can risk debt and
                opportunity costs. Some can even lead to negative return on investment.
              </p>
              <p className={styles.citation}>
                Escobari, Marcela, and Ian Seyal. &ldquo;The credential boom is here, but which ones
                actually help workers?&rdquo; <em>Brookings Institution</em>, 3 Feb. 2026,{' '}
                <a
                  href="https://www.brookings.edu/articles/credential-boom-which-ones-help-workers/"
                  className={styles.citeLink}>
                  www.brookings.edu/articles/credential-boom-which-ones-help-workers/
                </a>
                .
              </p>
              <p className={styles.citation}>
                Cellini, Stephanie Riegg. &ldquo;Gainfully employed? New evidence on the earnings,
                employment, and debt of for-profit certificate students.&rdquo; <em>Brookings Institution</em>,
                9 Feb. 2018,{' '}
                <a
                  href="https://www.brookings.edu/articles/gainfully-employed-new-evidence-on-the-earnings-employment-and-debt-of-for-profit-certificate-students/"
                  className={styles.citeLink}>
                  www.brookings.edu/articles/gainfully-employed-new-evidence-on-the-earnings-employment-and-debt-of-for-profit-certificate-students/
                </a>
                .
              </p>
            </article>

            <article className={styles.statBlock}>
              <p className={styles.statLead}>
                Failing to negotiate your salary properly — asking what you&apos;re really worth —
                can depress your earnings over decades.
              </p>
              <p className={styles.citation}>
                Chapman, E. F., et al. &ldquo;Job offer negotiations: A focused research approach.&rdquo;{' '}
                <em>ResearchGate</em>, Jan. 2017,{' '}
                <a
                  href="https://www.researchgate.net/publication/321669158_Job_offer_negotiations_A_focused_research_approach"
                  className={styles.citeLink}>
                  www.researchgate.net/publication/321669158_Job_offer_negotiations_A_focused_research_approach
                </a>
                .
              </p>
            </article>
          </section>

          <p className={styles.toolsIntro}>
            Try two tools from the Negocio product — the same logic also ships in our mobile apps.
          </p>

          <div className={styles.toolWrap}>
            <img
              className={styles.toolMascot}
              src="/mascot_glasses.png"
              alt="Negosh with glasses, tuition guide"
              width={96}
              height={96}
            />
            <TuitionTrajectory className={widgetStyles.cardFill} />
          </div>
          <div className={styles.toolWrap}>
            <img
              className={styles.toolMascot}
              src="/mascot.png"
              alt="Negosh in professional mode"
              width={96}
              height={96}
            />
            <NegotiationCalculator className={widgetStyles.cardFill} />
          </div>
        </div>

        <aside className={styles.sidebar}>
          <div className={styles.stickySignup}>
            <EarlyAccessForm className={widgetStyles.cardFill} />
          </div>
        </aside>
      </div>

      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Negocio</span>
        <span className={styles.sep}>·</span>
        <span>Illustrative tools only — not financial or legal advice.</span>
      </footer>
    </div>
  );
}
