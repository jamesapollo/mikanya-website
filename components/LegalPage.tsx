import type { ReactNode } from 'react';

export type LegalSection = {
  id: string;
  title: string;
  body: ReactNode;
};

export default function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <main className="page-enter">
      <section className="container" style={{ paddingTop: 8 }}>
        <div
          className="card"
          style={{
            padding: 'clamp(28px, 6vw, 64px)',
            background: 'linear-gradient(180deg, #ffffff 0%, #fbf8f0 100%)',
            borderRadius: 32,
          }}
        >
          <div style={{ maxWidth: 880 }}>
            <span className="eyebrow-pill">
              <span className="dot" />
              {eyebrow}
            </span>
            <h1 className="section-h" style={{ marginTop: 22 }}>
              {title}
            </h1>
            {intro && (
              <p
                className="muted"
                style={{ fontSize: 16.5, lineHeight: 1.7, marginTop: 20, marginBottom: 0, maxWidth: 720 }}
              >
                {intro}
              </p>
            )}
            <div className="row" style={{ gap: 10, marginTop: 24, flexWrap: 'wrap' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '7px 14px',
                  borderRadius: 999,
                  background: 'var(--paper)',
                  fontSize: 12.5,
                  color: 'var(--zinc-600)',
                  fontWeight: 500,
                }}
              >
                Last updated · {updated}
              </span>
            </div>
          </div>
        </div>

        <div className="grid-intro" style={{ marginTop: 48 }}>
          <aside>
            <div className="label-eyebrow">On this page</div>
            <nav className="legal-toc" aria-label="Page contents">
              {sections.map((s, i) => (
                <a key={s.id} href={`#${s.id}`}>
                  <span style={{ color: 'var(--zinc-400)', marginRight: 8 }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {s.title}
                </a>
              ))}
            </nav>
          </aside>

          <article className="card" style={{ padding: 'clamp(24px, 4vw, 48px)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
              {sections.map((s) => (
                <section key={s.id} id={s.id} style={{ scrollMarginTop: 100 }}>
                  <h2
                    style={{
                      fontSize: 'clamp(20px, 2vw, 24px)',
                      fontWeight: 600,
                      letterSpacing: '-0.015em',
                      margin: 0,
                    }}
                  >
                    {s.title}
                  </h2>
                  <div
                    className="legal-prose"
                    style={{
                      marginTop: 14,
                      color: 'var(--zinc-700)',
                      fontSize: 15,
                      lineHeight: 1.75,
                    }}
                  >
                    {s.body}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
