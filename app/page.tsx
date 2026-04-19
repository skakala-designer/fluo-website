import Image from 'next/image'

const C = {
  bg:        '#FFFFFF',
  text:      '#0A0A0A',
  gray:      '#767676',
  grayLight: '#F2F2F2',
  black:     '#0A0A0A',
  border:    'rgba(0,0,0,0.12)',
}

const label: React.CSSProperties = {
  fontSize: '11px',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  fontWeight: 500,
  fontFamily: 'var(--font-space), sans-serif',
}

const projects = [
  {
    client: 'adidas',
    project: 'Barcelona Flagship',
    category: 'Retail Design',
    image: '/images/adidas-barcelona.jpg',
    color: '#1A1A1A',
  },
  {
    client: 'Nike',
    project: 'Nike ID',
    category: 'Retail Design',
    image: '/images/nike-id.jpg',
    color: '#1A1A1A',
  },
  {
    client: 'OL Lyon',
    project: 'Stadium Store',
    category: 'Retail Design',
    image: '/images/ol-lyon.jpg',
    color: '#1A1A1A',
  },
  {
    client: 'Viessmann',
    project: 'Palác ARA',
    category: 'Spatial Design',
    image: '/images/viessmann-ara.png',
    color: '#1A1A1A',
  },
  {
    client: 'Viessmann',
    project: 'Palác Diamant',
    category: 'Spatial Design',
    image: '/images/viessmann-diamant.png',
    color: '#1A1A1A',
  },
  {
    client: 'Kofola',
    project: 'Targa Florio',
    category: 'Brand Experience',
    image: '/images/kofola.png',
    color: '#1A1A1A',
  },
  {
    client: 'adidas',
    project: 'PUREBOOST',
    category: 'Product Design',
    image: '/images/adidas-pureboost.jpg',
    color: '#1A1A1A',
  },
  {
    client: 'adidas',
    project: 'Man in the Van',
    category: 'Brand Experience',
    image: '/images/adidas-van.jpg',
    color: '#1A1A1A',
  },
  {
    client: "Levi's",
    project: 'Na Příkopě',
    category: 'Retail Design',
    image: null,
    color: '#1A1A1A',
  },
  {
    client: 'FC Barcelona',
    project: 'BARCA Campaign',
    category: 'Brand Experience',
    image: null,
    color: '#1A1A1A',
  },
]

const services = [
  {
    num: '01',
    title: 'Retail Design',
    body: 'Flagships, displays, full fit-outs. We build stores that make people spend money. That\'s why you hire us.',
  },
  {
    num: '02',
    title: 'Spatial Design',
    body: 'Your space is your brand. We make sure it doesn\'t embarrass you.',
  },
  {
    num: '03',
    title: 'Brand Experience',
    body: 'Pop-ups and installations people actually give a shit about. Not just something for the Instagram story.',
  },
]

const clients = ['adidas', 'Nike', "Levi's", 'Viessmann', 'Kofola', 'OL Lyon', 'FC Barcelona']

export default function Home() {
  return (
    <div style={{ backgroundColor: C.bg, color: C.text }}>

      {/* ── NAVIGATION ── */}
      <nav style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: C.bg,
        borderBottom: `1px solid ${C.border}`,
        padding: '0 48px',
        height: '68px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <a href="#" style={{ lineHeight: 0, display: 'block' }}>
          <img src="/logo-black.svg" alt="FLUO" style={{ height: '26px', width: 'auto' }} />
        </a>
        <div className="nav-desktop" style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
          {(['Work', 'Services', 'About'] as const).map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="nav-link"
              style={{ ...label, color: C.text }}
            >
              {item}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-black"
            style={{
              ...label,
              backgroundColor: C.black,
              color: '#FFFFFF',
              textDecoration: 'none',
              padding: '10px 26px',
              display: 'inline-block',
            }}
          >
            Contact
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        className="hero-section"
        style={{
          minHeight: 'calc(100vh - 68px)',
          display: 'flex',
          alignItems: 'center',
          padding: '80px 48px',
          gap: '64px',
          maxWidth: '1440px',
          margin: '0 auto',
          boxSizing: 'border-box',
        }}
      >
        {/* Text */}
        <div style={{ flex: '0 0 46%' }}>
          <p style={{ ...label, color: C.gray, marginBottom: '28px' }}>
            Retail Design Studio
          </p>
          <h1 style={{
            fontSize: 'clamp(54px, 6.5vw, 108px)',
            lineHeight: 0.97,
            fontWeight: 400,
            color: C.black,
            marginBottom: '36px',
          }}>
            Spaces that sell.<br />We build them.
          </h1>
          <p style={{
            fontSize: '16px',
            lineHeight: 1.75,
            color: C.text,
            opacity: 0.7,
            maxWidth: '380px',
            marginBottom: '52px',
            fontFamily: 'var(--font-space), sans-serif',
          }}>
            We design retail. People buy shit. That&apos;s the whole thing.
          </p>
          <div style={{ display: 'flex', gap: '28px', alignItems: 'center', flexWrap: 'wrap' }}>
            <a
              href="#work"
              className="btn-black"
              style={{
                ...label,
                backgroundColor: C.black,
                color: '#FFFFFF',
                textDecoration: 'none',
                padding: '15px 34px',
                display: 'inline-block',
              }}
            >
              The work
            </a>
            <a
              href="#contact"
              className="btn-outline-black"
              style={{
                ...label,
                color: C.black,
                textDecoration: 'none',
                borderBottom: `1px solid ${C.black}`,
                paddingBottom: '3px',
              }}
            >
              Talk to us →
            </a>
          </div>
        </div>

        {/* Images */}
        <div
          className="hero-images"
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gridTemplateRows: '290px 290px',
            gap: '8px',
          }}
        >
          <div style={{ position: 'relative', overflow: 'hidden', gridRow: 'span 2' }}>
            <Image
              src="/images/adidas-barcelona.jpg"
              alt="adidas Barcelona Flagship"
              fill
              className="project-img"
              sizes="25vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div style={{ position: 'relative', overflow: 'hidden' }}>
            <Image
              src="/images/nike-id.jpg"
              alt="Nike ID"
              fill
              className="project-img"
              sizes="15vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div style={{ position: 'relative', overflow: 'hidden' }}>
            <Image
              src="/images/ol-lyon.jpg"
              alt="OL Lyon Stadium Store"
              fill
              className="project-img"
              sizes="15vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      {/* ── CLIENT STRIP ── */}
      <div
        className="client-strip"
        style={{
          borderTop: `1px solid ${C.border}`,
          borderBottom: `1px solid ${C.border}`,
          padding: '18px 48px',
          display: 'flex',
          gap: '52px',
          alignItems: 'center',
        }}
      >
        <p style={{ ...label, color: C.gray, flexShrink: 0 }}>Clients who get it</p>
        {clients.map(c => (
          <span key={c} style={{ fontSize: '14px', fontWeight: 500, color: C.text, opacity: 0.4, whiteSpace: 'nowrap', fontFamily: 'var(--font-space), sans-serif' }}>
            {c}
          </span>
        ))}
      </div>

      {/* ── PORTFOLIO ── */}
      <section id="work" className="section-pad" style={{ padding: '120px 48px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          maxWidth: '1440px',
          margin: '0 auto 64px',
        }}>
          <h2 style={{ ...label, color: C.text, fontFamily: 'var(--font-space), sans-serif' }}>The Work</h2>
          <span style={{ fontSize: '13px', color: C.text, opacity: 0.3, fontFamily: 'var(--font-space), sans-serif' }}>{projects.length} projects</span>
        </div>

        <div
          className="portfolio-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '3px',
            maxWidth: '1440px',
            margin: '0 auto',
          }}
        >
          {projects.map((p, i) => (
            <div
              key={i}
              className="project-card"
              style={{
                position: 'relative',
                overflow: 'hidden',
                aspectRatio: '4/3',
                backgroundColor: p.color,
                cursor: 'default',
              }}
            >
              {p.image ? (
                <Image
                  src={p.image}
                  alt={`${p.client} — ${p.project}`}
                  fill
                  className="project-img"
                  sizes="(max-width: 520px) 100vw, (max-width: 960px) 50vw, 33vw"
                  style={{ objectFit: 'cover' }}
                />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '88px', fontWeight: 700, color: 'rgba(255,255,255,0.08)', letterSpacing: '-0.04em', fontFamily: 'var(--font-anton), sans-serif' }}>
                    {p.client.replace(/[^a-zA-Z]/g, '').charAt(0)}
                  </span>
                </div>
              )}

              {/* Default visible gradient label */}
              <div className="project-label" style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '20px 24px',
                background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%)',
              }}>
                <p style={{ color: '#FFFFFF', fontSize: '15px', fontWeight: 500, fontFamily: 'var(--font-space), sans-serif' }}>{p.client}</p>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '13px', marginTop: '2px', fontFamily: 'var(--font-space), sans-serif' }}>{p.project}</p>
              </div>

              {/* Hover overlay */}
              <div className="project-overlay" style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(0,0,0,0.93)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '32px',
              }}>
                <p style={{ ...label, color: '#FFFFFF', opacity: 0.5, marginBottom: '10px' }}>{p.category}</p>
                <h3 style={{ fontSize: '26px', color: '#FFFFFF', fontWeight: 400, lineHeight: 1.15, marginBottom: '8px' }}>
                  {p.project}
                </h3>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.04em', fontFamily: 'var(--font-space), sans-serif' }}>{p.client}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="section-pad" style={{ padding: '120px 48px', backgroundColor: C.grayLight }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
          <h2 style={{ ...label, color: C.text, marginBottom: '80px', fontFamily: 'var(--font-space), sans-serif' }}>How we operate</h2>
          <div
            className="services-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '64px' }}
          >
            {services.map(s => (
              <div key={s.num}>
                <p style={{ ...label, color: C.gray, marginBottom: '28px' }}>{s.num}</p>
                <h3 style={{ fontSize: '38px', fontWeight: 400, color: C.black, lineHeight: 1.1, marginBottom: '20px' }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: '15px', lineHeight: 1.78, color: C.text, opacity: 0.75, fontFamily: 'var(--font-space), sans-serif' }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="section-pad" style={{ backgroundColor: C.black, padding: '140px 48px' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ ...label, color: 'rgba(255,255,255,0.4)', marginBottom: '56px' }}>Who the f*ck we are</p>
          <p style={{
            fontSize: 'clamp(22px, 3vw, 42px)',
            lineHeight: 1.44,
            color: '#FFFFFF',
            fontWeight: 400,
            marginBottom: '44px',
            fontFamily: 'var(--font-anton), sans-serif',
          }}>
            We design spaces for brands that give a damn about results. Not awards. Results.
          </p>
          <p style={{
            fontSize: '16px',
            lineHeight: 1.8,
            color: 'rgba(255,255,255,0.45)',
            maxWidth: '500px',
            margin: '0 auto',
            fontFamily: 'var(--font-space), sans-serif',
          }}>
            Function first. Every time. Everything else is bullshit.
          </p>
        </div>
      </section>

      {/* ── CONTACT CTA ── */}
      <section id="contact" className="section-pad" style={{ backgroundColor: C.black, padding: '140px 48px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <p style={{ ...label, color: 'rgba(255,255,255,0.35)', marginBottom: '40px' }}>Make it happen</p>
        <h2 style={{
          fontSize: 'clamp(48px, 7vw, 112px)',
          fontWeight: 400,
          color: '#FFFFFF',
          lineHeight: 0.95,
          marginBottom: '60px',
        }}>
          Let&apos;s build something<br />worth a damn.
        </h2>
        <a
          href="mailto:hello@fluo.studio"
          style={{
            fontSize: '22px',
            color: '#FFFFFF',
            textDecoration: 'none',
            borderBottom: '2px solid rgba(255,255,255,0.25)',
            paddingBottom: '6px',
            letterSpacing: '0.01em',
            fontWeight: 300,
            fontFamily: 'var(--font-space), sans-serif',
          }}
        >
          hello@fluo.studio
        </a>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ backgroundColor: '#000000', padding: '40px 48px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="footer-inner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <img src="/logo-white.svg" alt="FLUO" style={{ height: '22px', width: 'auto' }} />
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.05em', fontFamily: 'var(--font-space), sans-serif' }}>
            © {new Date().getFullYear()} FLUO. All rights reserved.
          </p>
          <div className="footer-links" style={{ display: 'flex', gap: '32px' }}>
            {['Work', 'Services', 'About', 'Contact'].map(l => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="nav-link"
                style={{ ...label, color: 'rgba(255,255,255,0.35)', fontSize: '11px', textDecoration: 'none' }}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </footer>

    </div>
  )
}
