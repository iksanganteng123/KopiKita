import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bean,
  Camera,
  Check,
  Clock3,
  Coffee,
  MapPin,
  Menu,
  Phone,
  Star,
  X,
} from 'lucide-react'
import './App.css'

const currentYear = new Date().getFullYear()

const navigation = [
  { label: 'Our coffee', href: '#coffee' },
  { label: 'Our story', href: '#story' },
  { label: 'Kind words', href: '#reviews' },
  { label: 'Visit us', href: '#contact' },
]

const coffees = [
  {
    name: 'Sunrise Blend',
    notes: 'Milk chocolate · Orange · Honey',
    origin: 'Bali & Flores',
    price: '$18',
    image:
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Freshly brewed coffee being poured into a cup',
    tag: 'BESTSELLER',
  },
  {
    name: 'Sunday Slow',
    notes: 'Caramel · Roasted almond · Fig',
    origin: 'West Java',
    price: '$20',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Creamy iced coffee served over ice',
    tag: 'EASY DRINKING',
  },
  {
    name: 'After Hours',
    notes: 'Dark chocolate · Cherry · Spice',
    origin: 'Sumatra',
    price: '$22',
    image:
      'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Rich espresso topped with a delicate crema',
    tag: 'SMALL BATCH',
  },
]

const testimonials = [
  {
    quote:
      'The kind of coffee that makes you slow down and actually taste your morning. Sunrise Blend is a staple in our kitchen now.',
    name: 'Nadia P.',
    detail: 'KopiKita regular',
  },
  {
    quote:
      'You can feel the care in every detail, from the first sip to the lovely people behind the counter. My happy place in the city.',
    name: 'Rafi A.',
    detail: 'Local since 2022',
  },
  {
    quote:
      'Finally, coffee with a real sense of place. Their beans are thoughtful, beautifully roasted, and always a joy to share.',
    name: 'Maya S.',
    detail: 'Coffee enthusiast',
  },
]

function Brand({ light = false }) {
  return (
    <a
      className={`brand ${light ? 'brand-light' : ''}`}
      href="#home"
      aria-label="KopiKita home"
    >
      <span className="brand-mark" aria-hidden="true">
        <Coffee size={21} strokeWidth={1.8} />
      </span>
      <span className="brand-name">kopikita<span>.</span></span>
    </a>
  )
}

function SectionEyebrow({ children, light = false }) {
  return (
    <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>
      <span className="eyebrow-line" />
      {children}
    </p>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10">
        <Brand />
        <nav
          id="primary-navigation"
          className={`main-nav ${menuOpen ? 'main-nav-open' : ''}`}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a
            className="nav-cta"
            href="#contact"
            onClick={() => setMenuOpen(false)}
          >
            Find your cup <ArrowUpRight size={15} />
          </a>
        </nav>
        <button
          className="mobile-menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-inner mx-auto grid max-w-7xl items-center px-5 md:px-10">
        <div className="hero-copy reveal">
          <SectionEyebrow>GOOD DAYS START HERE</SectionEyebrow>
          <h1 className="font-editorial">
            A little
            <br />
            <span>coffee,</span>
            <br />
            a lot of <em>good.</em>
          </h1>
          <p className="hero-description">
            Thoughtfully sourced Indonesian coffee, roasted for the moments
            worth slowing down for.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#coffee">
              Meet your new favorite <ArrowRight size={17} />
            </a>
            <a className="text-link" href="#story">
              Our little story <ArrowDown size={15} />
            </a>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span>N</span>
              <span>R</span>
              <span>M</span>
              <span>+</span>
            </div>
            <div>
              <div className="proof-stars" role="img" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, index) => (
                  <Star key={index} size={12} fill="currentColor" />
                ))}
              </div>
              <p>Made for your everyday kind of magic</p>
            </div>
          </div>
        </div>
        <div className="hero-visual reveal reveal-delay">
          <div className="hero-photo-wrap">
            <img
              className="hero-photo"
              src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=90"
              alt="A warm, sunlit coffee shop with a freshly made cup"
            />
            <div className="hero-photo-shade" />
            <div className="photo-caption">
              <span>01 / 03</span>
              <span>Made slowly, shared gladly.</span>
            </div>
          </div>
          <div className="hero-stamp" role="img" aria-label="Small batch, big heart">
            <span className="stamp-top">SMALL BATCH</span>
            <Bean size={25} strokeWidth={1.5} />
            <span className="stamp-bottom">BIG HEART</span>
          </div>
          <div className="hero-note">
            <span className="note-spark">✳</span>
            <span>From our island<br />to your cup</span>
          </div>
        </div>
      </div>
      <div className="hero-bottom mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10">
        <span>ROASTED WITH INTENTION IN JAKARTA</span>
        <a href="#coffee">SCROLL A LITTLE <ArrowDown size={13} /></a>
      </div>
    </section>
  )
}

function ProductCard({ coffee, index }) {
  return (
    <article className="product-card reveal" style={{ '--reveal-delay': `${index * 100}ms` }}>
      <a className="product-image-link" href="#contact" aria-label={`Ask us about ${coffee.name}`}>
        <img src={coffee.image} alt={coffee.imageAlt} loading="lazy" />
        <span className="product-tag">{coffee.tag}</span>
        <span className="product-image-arrow" aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
      </a>
      <div className="product-info">
        <div className="product-heading">
          <h3 className="font-editorial">{coffee.name}</h3>
          <span>{coffee.price}</span>
        </div>
        <p className="product-notes">{coffee.notes}</p>
        <div className="product-origin">
          <span>{coffee.origin}</span>
          <a href="#contact">Meet this roast <ArrowRight size={14} /></a>
        </div>
      </div>
    </article>
  )
}

function CoffeeMenu() {
  return (
    <section className="coffee-section section-pad" id="coffee">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="section-heading reveal">
          <div>
            <SectionEyebrow>A GOOD PLACE TO START</SectionEyebrow>
            <h2 className="section-title font-editorial">
              Your daily <em>little</em>
              <br className="hidden sm:block" /> moment of joy.
            </h2>
          </div>
          <p>
            Good beans, no fuss. Every bag is a love letter to the people and
            places behind your cup.
          </p>
        </div>
        <div className="product-grid">
          {coffees.map((coffee, index) => (
            <ProductCard key={coffee.name} coffee={coffee} index={index} />
          ))}
        </div>
        <div className="coffee-footnote reveal">
          <span><Bean size={16} /> Freshly roasted in small batches</span>
          <a className="text-link" href="#contact">
            Have a question? Say hello <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}

function OurStory() {
  return (
    <section className="story-section section-pad" id="story">
      <div className="story-inner mx-auto grid max-w-7xl items-center px-5 md:px-10">
        <div className="story-visual reveal">
          <div className="story-image-main">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85"
              alt="A barista preparing a cup of coffee with care"
              loading="lazy"
            />
          </div>
          <div className="story-image-small">
            <img
              src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=600&q=85"
              alt="Freshly roasted coffee beans"
              loading="lazy"
            />
          </div>
          <div className="story-number font-editorial">01<span>/</span>04</div>
        </div>
        <div className="story-copy reveal reveal-delay">
          <SectionEyebrow>A LITTLE ABOUT US</SectionEyebrow>
          <h2 className="section-title font-editorial">
            Coffee tastes
            <br />better when
            <br />it <em>means more.</em>
          </h2>
          <p className="story-description">
            KopiKita means “our coffee.” We started with a simple thought:
            coffee can bring us closer—to where it comes from, and to each
            other.
          </p>
          <p className="story-description story-description-secondary">
            So we work with Indonesian farmers, roast in small batches, and
            make room at the table for everyone. Nothing complicated. Just
            good coffee, made with care.
          </p>
          <ul className="story-values">
            <li><Check size={16} /> Grown with good people</li>
            <li><Check size={16} /> Roasted fresh, always</li>
            <li><Check size={16} /> Better together</li>
          </ul>
          <a className="button button-outline" href="#contact">
            Get to know us <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="testimonial-section section-pad" id="reviews">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="testimonial-heading reveal">
          <SectionEyebrow light>THE NICE THINGS YOU SAY</SectionEyebrow>
          <h2 className="font-editorial">
            Better with <em>you.</em>
          </h2>
          <p>Some very kind words from our corner of the coffee community.</p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial, index) => (
            <article
              className="testimonial-card reveal"
              key={testimonial.name}
              style={{ '--reveal-delay': `${index * 100}ms` }}
            >
              <div className="testimonial-stars" role="img" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, starIndex) => (
                  <Star key={starIndex} size={13} fill="currentColor" />
                ))}
              </div>
              <blockquote className="font-editorial">“{testimonial.quote}”</blockquote>
              <div className="testimonial-person">
                <span className="person-initial">{testimonial.name.charAt(0)}</span>
                <span><strong>{testimonial.name}</strong><small>{testimonial.detail}</small></span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact-section section-pad" id="contact">
      <div className="contact-inner mx-auto grid max-w-7xl items-center px-5 md:px-10">
        <div className="contact-copy reveal">
          <SectionEyebrow>COME ON IN</SectionEyebrow>
          <h2 className="section-title font-editorial">
            There’s always
            <br />room for <em>one more.</em>
          </h2>
          <p>
            A friendly hello, a good cup, and a seat by the window. We’ll save
            you one.
          </p>
          <div className="contact-details">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Jl.+Kemang+Raya%2C+Jakarta+Selatan"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-icon"><MapPin size={18} /></span>
              <span><strong>Find our little corner</strong><small>Jl. Kemang Raya, Jakarta Selatan</small></span>
              <ArrowUpRight size={15} className="contact-arrow" />
            </a>
            <a href="tel:+622171234567">
              <span className="contact-icon"><Phone size={17} /></span>
              <span><strong>Give us a ring</strong><small>+62 21 7123 4567</small></span>
              <ArrowUpRight size={15} className="contact-arrow" />
            </a>
            <div className="contact-hours">
              <span className="contact-icon"><Clock3 size={17} /></span>
              <span><strong>Here for your coffee break</strong><small>Every day, 8 am — 8 pm</small></span>
            </div>
          </div>
          <a
            className="button button-dark contact-button"
            href="mailto:hello@kopikita.coffee?subject=Hello%20KopiKita"
          >
            Say hello <ArrowRight size={16} />
          </a>
        </div>
        <div className="contact-visual reveal reveal-delay">
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85"
            alt="A cozy neighborhood coffee shop ready to welcome you"
            loading="lazy"
          />
          <div className="contact-visual-note">
            <span className="note-spark">✳</span>
            <span>Come as you are.<br />Stay for one more.</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner mx-auto max-w-7xl px-5 md:px-10">
        <div className="footer-top">
          <div className="footer-brand">
            <Brand light />
            <p>A little coffee, a lot of good.<br />Made with love in Jakarta.</p>
          </div>
          <div className="footer-links">
            <span className="footer-label">TAKE A LITTLE LOOK</span>
            {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </div>
          <div className="footer-social">
            <span className="footer-label">LET’S BE FRIENDS</span>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              <Camera size={18} /> Follow along <ArrowUpRight size={14} />
            </a>
            <a href="mailto:hello@kopikita.coffee">
              hello@kopikita.coffee <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {currentYear} KopiKita. Made for good days.</span>
          <span>GOOD COFFEE. GOOD COMPANY. ALWAYS.</span>
          <a href="#home">Back to the top ↑</a>
        </div>
      </div>
    </footer>
  )
}

function App() {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal')

    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div className="announcement-bar">
        <span>GOOD THINGS ARE BREWING</span>
        <span className="announcement-separator">✳</span>
        <span>FREE SHIPPING ON ORDERS OVER $40</span>
        <span className="announcement-separator">✳</span>
        <span>GOOD THINGS ARE BREWING</span>
      </div>
      <Header />
      <main>
        <Hero />
        <CoffeeMenu />
        <OurStory />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
