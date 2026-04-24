import { profile, certifications } from '../../data/portfolio.js'

export default function AboutApp() {
  return (
    <div className="about">
      {/* Sidebar — system profile */}
      <div className="about__side">
        <div className="about__avatar">{profile.initials}</div>
        <div>
          <div className="about__name">{profile.name}</div>
          <div className="about__role-tag">{profile.title}</div>
        </div>

        <div className="about__meta">
          <div className="about__row">
            <span className="about__row-icon">📍</span>
            {profile.location}
          </div>
          <div className="about__row">
            <span className="about__row-icon">✉️</span>
            {profile.email}
          </div>
          <div className="about__row">
            <span className="about__row-icon">📞</span>
            {profile.phone}
          </div>
          <div className="about__row">
            <span className="about__row-icon">🔗</span>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
              LinkedIn
            </a>
          </div>
        </div>

        <div>
          <div className="about__section-hd">System Stats</div>
          <div className="about__stats">
            <div className="about__stat">
              <div className="about__stat-val">2+</div>
              <div className="about__stat-lbl">Years Dev</div>
            </div>
            <div className="about__stat">
              <div className="about__stat-val">2</div>
              <div className="about__stat-lbl">Projects</div>
            </div>
            <div className="about__stat">
              <div className="about__stat-val">5yr</div>
              <div className="about__stat-lbl">EE Degree</div>
            </div>
            <div className="about__stat">
              <div className="about__stat-val">4</div>
              <div className="about__stat-lbl">Certs</div>
            </div>
          </div>
        </div>

        <div>
          <div className="about__section-hd">Education</div>
          <div className="about__row" style={{ flexDirection: 'column', gap: 3 }}>
            <span style={{ color: 'var(--text)', fontSize: 12, fontWeight: 500 }}>B.Sc. Electrical Engineering</span>
            <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>Al-Hussein Technical University</span>
            <span style={{ color: 'var(--text-dim)', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' }}>2018 – 2023 · GPA 3.05</span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="about__main">
        <div>
          <div className="about__section-title">Who I Am</div>
          <div className="about__story">
            <div className="about__card">
              <div className="about__card-lbl">Current Role</div>
              <div className="about__card-text">{profile.summary}</div>
            </div>
            <div className="about__card green">
              <div className="about__card-lbl">EE → Software Engineer</div>
              <div className="about__card-text">{profile.origin}</div>
            </div>
            <div className="about__card purple">
              <div className="about__card-lbl">What Drives Me</div>
              <div className="about__card-text">{profile.drive}</div>
            </div>
            <div className="about__card orange">
              <div className="about__card-lbl">Stack I Reach For</div>
              <div className="about__card-text">
                Angular 17 · TypeScript · SCSS · RxJS · Node.js · Express.js · Python FastAPI · MongoDB · REST APIs · Git
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="about__section-title">Certifications</div>
          {certifications.map((c, i) => (
            <div className="about__cert" key={i}>
              <span className="about__cert-dot" />
              <span className="about__cert-name">{c.name} — <em style={{ color: 'var(--text-dim)', fontStyle: 'normal' }}>{c.issuer}</em></span>
              <span className="about__cert-meta">{c.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
