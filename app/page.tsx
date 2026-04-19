import Image from 'next/image'

const C = {
  bg: '#FFFDEB',
  text: '#434343',
  coral: '#E2835A',
  coralLight: '#FFD2BE',
  gold: '#9A7F35',
  goldLight: '#FFFABE',
  navy: '#043C4C',
  cyan: '#1CB7D3',
  mint: '#43D598',
  mintLight: '#BEFFE4',
}

const label: React.CSSProperties = {
  fontSize: '11px',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  fontWeight: 500,
}

const projects = [
  {
    client: 'adidas',
    project: 'Barcelona Flagship',
    category: 'Retail Design',
    image: '/images/adidas-barcelona.jpg',
    color: C.navy,
  },
  {
    client: 'Nike',
    project: 'Nike ID',
    category: 'Retail Design',
    image: '/images/nike-id.jpg',
    color: C.coral,
  },
  {
    client: 'OL Lyon',
    project: 'Stadium Store',
    category: 'Retail Design',
    image: '/images/ol-lyon.jpg',
    color: C.gold,
  },
  {
    client: 'Viessmann',
    project: 'Palác ARA',
    category: 'Spatial Design',
    image: '/images/viessmann-ara.png',
    color: C.cyan,
  },
  {
    client: 'Viessmann',
    project: 'Palác Diamant',
    category: 'Spatial Design',
    image: '/images/viessmann-diamant.png',
    color: C.mint,
  },
  {
    client: 'Kofola',
    project: 'Targa Florio',
    category: 'Brand Experience',
    image: '/images/kofola.png',
    color: C.coral,
  },
  {
    client: 'adidas',
    project: 'PUREBOOST',
    category: 'Product Design',
    image: '/images/adidas-pureboost.jpg',
    color: C.navy,
  },
  {
    client: 'adidas',
    project: 'Man in the Van',
    category: 'Brand Experience',
    image: '/images/adidas-van.jpg',
    color: C.gold,
  },
  {
    client: "Levi's",
    project: 'Na Příkopě',
    category: 'Retail Design',
    image: null,
    color: C.coral,
  },
  {
    client: 'FC Barcelona',
    project: 'BARCA Campaign',
    category: 'Brand Experience',
    image: null,
    color: C.navy,
  },
]

const services = [
  {
    num: '01',
    title: 'Retail Design',
    body: 'Flagship stores, product displays, and retail concepts that convert visitors into loyal customers.',
    accent: C.coral,
  },
  {
    num: '02',
    title: 'Spatial Design',
    body: 'Branded showrooms, offices, and environments that communicate your values through space.',
    accent: C.gold,
  },
  {
    num: '03',
    title: 'Brand Experience',
    body: 'Pop-up activations, campaign installations, and immersive moments that people remember.',
    accent: C.navy,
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
        borderBottom: '1px solid rgba(67,67,67,0.1)',
        padding: '0 48px',
        height: '68px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <a href="#" style={{ lineHeight: 0, display: 'block' }}>
          <img src="/logo.svg" alt="FLUO" style={{ height: '26px', width: 'auto' }} />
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
            className="btn-coral"
            style={{
              ...label,
              backgroundColor: C.coral,
              color: C.bg,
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
          <p style={{ ...label, color: C.coral, marginBottom: '28px' }}>
            Retail Design Studio
          </p>
          <h1 style={{
            fontSize: 'clamp(54px, 6.5vw, 108px)',
            lineHeight: 0.97,
            fontWeight: 400,
            color: C.navy,
            letterSpacing: '-0.025em',
            marginBottom: '36px',
          }}>
            Where<br />function<br />meets form.
          </h1>
          <p style={{
            fontSize: '16px',
            lineHeight: 1.75,
            color: C.text,
            opacity: 0.75,
            maxWidth: '380px',
            marginBottom: '52px',
          }}>
            Premium retail experiences and spatial design for brands that demand excellence.
          </p>
          <div style={{ display: 'flex', gap: '28px', alignItems: 'center', flexWrap: 'wrap' }}>
            <a
              href="#work"
              className="btn-navy"
              style={{
                ...label,
                backgroundColor: C.navy,
                color: C.bg,
                textDecoration: 'none',
                padding: '15px 34px',
                display: 'inline-block',
              }}
            >
              See our work
            </a>
            <a
              href="#contact"
              style={{
                ...label,
                color: C.navy,
                textDecoration: 'none',
                borderBottom: `1px solid ${C.navy}`,
                paddingBottom: '3px',
              }}
            >
              Get in touch →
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
          borderTop: '1px solid rgba(67,67,67,0.1)',
          borderBottom: '1px solid rgba(67,67,67,0.1)',
          padding: '18px 48px',
          display: 'flex',
          gap: '52px',
          alignItems: 'center',
        }}
      >
        <p style={{ ...label, color: C.gold, flexShrink: 0 }}>Trusted by</p>
        {clients.map(c => (
          <span key={c} style={{ fontSize: '14px', fontWeight: 500, color: C.text, opacity: 0.45, whiteSpace: 'nowrap' }}>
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
          <h2 style={{ ...label, color: C.text }}>Selected Work</h2>
          <span style={{ fontSize: '13px', color: C.text, opacity: 0.3 }}>{projects.length} projects</span>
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
                <div style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <span style={{
                    fontSize: '88px',
                    fontWeight: 700,
                    color: 'rgba(255,253,235,0.12)',
                    letterSpacing: '-0.04em',
                  }}>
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
                background: 'linear-gradient(to top, rgba(4,60,76,0.78) 0%, transparent 100%)',
              }}>
                <p style={{ color: C.bg, fontSize: '15px', fontWeight: 500 }}>{p.client}</p>
                <p style={{ color: 'rgba(255,253,235,0.6)', fontSize: '13px', marginTop: '2px' }}>{p.project}</p>
              </div>

              {/* Hover overlay */}
              <div className="project-overlay" style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(4,60,76,0.93)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '32px',
              }}>
                <p style={{ ...label, color: C.coral, marginBottom: '10px' }}>{p.category}</p>
                <h3 style={{ fontSize: '26px', color: C.bg, fontWeight: 400, lineHeight: 1.15, marginBottom: '8px' }}>
                  {p.project}
                </h3>
                <p style={{ fontSize: '13px', color: 'rgba(255,253,235,0.45)', letterSpacing: '0.04em' }}>{p.client}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="section-pad" style={{ padding: '120px 48px', backgroundColor: C.goldLight }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
          <h2 style={{ ...label, color: C.text, marginBottom: '80px' }}>What we do</h2>
          <div
            className="services-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '64px' }}
          >
            {services.map(s => (
              <div key={s.num}>
                <p style={{ ...label, color: s.accent, marginBottom: '28px' }}>{s.num}</p>
                <h3 style={{ fontSize: '38px', fontWeight: 400, color: C.navy, lineHeight: 1.1, marginBottom: '20px' }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: '15px', lineHeight: 1.78, color: C.text, opacity: 0.8 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="section-pad" style={{ backgroundColor: C.navy, padding: '140px 48px' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ ...label, color: C.mint, marginBottom: '56px' }}>About FLUO</p>
          <p style={{
            fontSize: 'clamp(22px, 3vw, 42px)',
            lineHeight: 1.44,
            color: C.bg,
            fontWeight: 400,
            marginBottom: '44px',
          }}>
            On a mission to materialise the eternal balance of function and form, for the modern lifestyle that demands unique and usable style.
          </p>
          <p style={{
            fontSize: '16px',
            lineHeight: 1.8,
            color: 'rgba(255,253,235,0.5)',
            maxWidth: '500px',
            margin: '0 auto',
          }}>
            Our design principles seek to transform unique spaces into special experiences that your customers will love.
          </p>
        </div>
      </section>

      {/* ── CONTACT CTA ── */}
      <section id="contact" className="section-pad" style={{ backgroundColor: C.coral, padding: '140px 48px', textAlign: 'center' }}>
        <p style={{ ...label, color: 'rgba(255,253,235,0.55)', marginBottom: '40px' }}>Start a project</p>
        <h2 style={{
          fontSize: 'clamp(48px, 7vw, 112px)',
          fontWeight: 400,
          color: C.bg,
          lineHeight: 0.95,
          letterSpacing: '-0.03em',
          marginBottom: '60px',
        }}>
          Let&apos;s work<br />together.
        </h2>
        <a
          href="mailto:hello@fluo.studio"
          style={{
            fontSize: '22px',
            color: C.bg,
            textDecoration: 'none',
            borderBottom: '2px solid rgba(255,253,235,0.3)',
            paddingBottom: '6px',
            letterSpacing: '0.01em',
            fontWeight: 300,
          }}
        >
          hello@fluo.studio
        </a>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ backgroundColor: C.navy, padding: '40px 48px', borderTop: '1px solid rgba(255,253,235,0.07)' }}>
        <div className="footer-inner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <img src="/logo-white.svg" alt="FLUO" style={{ height: '22px', width: 'auto' }} />
          <p style={{ fontSize: '12px', color: 'rgba(255,253,235,0.3)', letterSpacing: '0.05em' }}>
            © {new Date().getFullYear()} FLUO. All rights reserved.
          </p>
          <div className="footer-links" style={{ display: 'flex', gap: '32px' }}>
            {['Work', 'Services', 'About', 'Contact'].map(l => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="nav-link"
                style={{ ...label, color: 'rgba(255,253,235,0.4)', fontSize: '11px', textDecoration: 'none' }}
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
