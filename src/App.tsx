import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { ArrowDownToLine, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const FEATURE_SCENES = [
  {
    title: <>Just talk.<br />We’ll organize.</>,
    body: 'Say whatever is on your mind. Novu transcribes it, pulls out the tasks, and structures your day in seconds.',
  },
  {
    title: <>Prioritise what<br />actually matters.</>,
    body: 'You always pick three priorities. No more pretending that everything on your list deserves the same attention.',
  },
  {
    title: <>Stay out of<br />your own way.</>,
    body: 'No endless lists. No constant notifications. Just the day you set yourself, structured and clear.',
  },
  {
    title: <>See your day<br />clearly.</>,
    body: 'At night, reflect on what actually happened and carry the bits worth keeping into tomorrow.',
  },
]

const HIGHLIGHTS = [
  {
    title: 'Just open and talk',
    description: "Open Novu in the morning and say what's on your mind. It transcribes you, pulls out the tasks, and writes them up so you don't have to.",
    variant: 'photo',
    image: '/assets/cheerful-phone-user.jpg',
    alt: 'A smiling person using Novu on a phone',
  },
  {
    title: 'Structure in seconds',
    description: 'Novu reads what you said, finds the real tasks inside it, and lays out your full day in less time than it takes to pour coffee.',
    variant: 'phone',
    image: '/assets/novu-second.png',
    alt: 'Novu turning a spoken update into a structured day',
  },
  {
    title: 'The power of three',
    description: 'You always pick three priorities. The constraint forces clarity and gives every day a real shape before it starts.',
    variant: 'priority',
    image: '/assets/contemplative-back.jpg',
    alt: 'A calm person representing focused priorities',
  },
  {
    title: 'Right from your wrist',
    description: 'Glance at your three priorities, capture a quick task by voice, and tick off what you finished without reaching for your phone.',
    variant: 'watch',
    image: '/assets/misty-cabin.jpg',
    alt: 'A misty landscape behind the Novu Apple Watch experience',
  },
  {
    title: 'A weekly moment',
    description: "Every Sunday Novu turns your week into a Word, a pattern, a highlight, and a challenge for the week ahead. It's a moment, not a dashboard.",
    variant: 'weekly',
    image: '/assets/weekly-insights.jpg',
    alt: "Novu's weekly insights screen",
  },
]

const GALLERY_PAGE_COUNT = 3
const PHONE_SCROLL_VIDEO_DURATION = 22.5

function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const lenis = new Lenis({
      duration: reducedMotion.matches ? 0 : 1.1,
      smoothWheel: !reducedMotion.matches,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.1,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const update = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    const onAnchorClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link) return
      const target = document.querySelector(link.hash)
      if (!target) return
      event.preventDefault()
      lenis.scrollTo(target as HTMLElement, { offset: -112 })
    }

    document.addEventListener('click', onAnchorClick)

    return () => {
      document.removeEventListener('click', onAnchorClick)
      gsap.ticker.remove(update)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])
}

function App() {
  const root = useRef<HTMLDivElement>(null)
  const galleryRef = useRef<HTMLDivElement>(null)
  const phoneVideoRef = useRef<HTMLVideoElement>(null)
  const galleryDrag = useRef({ active: false, startX: 0, scrollLeft: 0 })
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [lightNav, setLightNav] = useState(false)
  const [galleryPage, setGalleryPage] = useState(0)
  const [galleryDragging, setGalleryDragging] = useState(false)

  useSmoothScroll()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 768px)')
    const onDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onDesktopChange)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onDesktopChange)
    }
  }, [])

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const targets = ['.navbar', '.hero-line', '.hero-copy', '.hero-cta']

      if (reducedMotion) {
        gsap.set(targets, { clearProps: 'all', autoAlpha: 1, y: 0, scale: 1 })
        return
      }

      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

      timeline
        .from('.navbar', { autoAlpha: 0, y: -16, duration: 0.8 })
        .from('.hero-line', { autoAlpha: 0, y: 30, duration: 1.15, stagger: 0.12 }, '-=0.35')
        .from('.hero-copy', { autoAlpha: 0, y: 18, duration: 0.85 }, '-=0.65')
        .from('.hero-cta', { autoAlpha: 0, y: 14, scale: 0.98, duration: 0.75 }, '-=0.55')

      return () => timeline.kill()
    },
    { scope: root },
  )

  useGSAP(
    () => {
      const scenes = gsap.utils.toArray<HTMLElement>('.feature-scene')
      const media = gsap.matchMedia()

      media.add(
        {
          desktop: '(min-width: 900px)',
          mobile: '(max-width: 899px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { desktop, reduceMotion } = context.conditions as {
            desktop: boolean
            mobile: boolean
            reduceMotion: boolean
          }

          if (reduceMotion) {
            gsap.set(scenes, { autoAlpha: 0, y: 0 })
            gsap.set(scenes[0], { autoAlpha: 1 })
            if (phoneVideoRef.current) phoneVideoRef.current.currentTime = 0
            return
          }

          if (desktop) {
            gsap.set(scenes, { autoAlpha: 0, y: 58 })
            gsap.set(scenes[0], { autoAlpha: 1, y: 0 })

            const timeline = gsap.timeline({
              scrollTrigger: {
                id: 'features-phone-scroll',
                trigger: '.features',
                start: 'top top',
                end: '+=2600',
                pin: '.features__stage',
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onEnter: () => setLightNav(true),
                onEnterBack: () => setLightNav(true),
                onLeaveBack: () => setLightNav(false),
                onUpdate: (self) => {
                  const video = phoneVideoRef.current
                  if (!video || video.readyState < 1) return
                  const nextTime = self.progress * PHONE_SCROLL_VIDEO_DURATION
                  if (Math.abs(video.currentTime - nextTime) > 0.025) {
                    video.currentTime = nextTime
                  }
                },
              },
            })

            timeline
              .to(scenes[0], { autoAlpha: 0, y: -70, duration: 0.07, ease: 'power2.inOut' }, 0.18)
              .fromTo(scenes[1], { autoAlpha: 0, y: 70 }, { autoAlpha: 1, y: 0, duration: 0.08, ease: 'power3.out' }, 0.22)
              .to(scenes[1], { autoAlpha: 0, y: -70, duration: 0.07, ease: 'power2.inOut' }, 0.5)
              .fromTo(scenes[2], { autoAlpha: 0, y: 70 }, { autoAlpha: 1, y: 0, duration: 0.08, ease: 'power3.out' }, 0.54)
              .to(scenes[2], { autoAlpha: 0, y: -70, duration: 0.07, ease: 'power2.inOut' }, 0.64)
              .fromTo(scenes[3], { autoAlpha: 0, y: 70 }, { autoAlpha: 1, y: 0, duration: 0.08, ease: 'power3.out' }, 0.68)
              .to({ progress: 0 }, { progress: 1, duration: 0.001 }, 0.999)

            return
          }
        },
      )

      document.fonts.ready.then(() => ScrollTrigger.refresh())

      return () => media.revert()
    },
    { scope: root },
  )

  const closeMenu = () => setMenuOpen(false)

  const moveGallery = (page: number) => {
    const gallery = galleryRef.current
    if (!gallery) return
    const nextPage = Math.max(0, Math.min(GALLERY_PAGE_COUNT - 1, page))
    const maxScroll = gallery.scrollWidth - gallery.clientWidth
    setGalleryPage(nextPage)
    gallery.scrollTo({
      left: maxScroll * (nextPage / (GALLERY_PAGE_COUNT - 1)),
      behavior: 'smooth',
    })
  }

  const updateGalleryPage = () => {
    const gallery = galleryRef.current
    if (!gallery || galleryDrag.current.active) return
    const maxScroll = gallery.scrollWidth - gallery.clientWidth
    if (maxScroll <= 0) return
    setGalleryPage(Math.round((gallery.scrollLeft / maxScroll) * (GALLERY_PAGE_COUNT - 1)))
  }

  const startGalleryDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    const gallery = galleryRef.current
    if (!gallery) return
    galleryDrag.current = {
      active: true,
      startX: event.clientX,
      scrollLeft: gallery.scrollLeft,
    }
    setGalleryDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const dragGallery = (event: ReactPointerEvent<HTMLDivElement>) => {
    const gallery = galleryRef.current
    if (!gallery || !galleryDrag.current.active) return
    event.preventDefault()
    gallery.scrollLeft = galleryDrag.current.scrollLeft - (event.clientX - galleryDrag.current.startX)
  }

  const finishGalleryDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const gallery = galleryRef.current
    if (!gallery || !galleryDrag.current.active) return
    galleryDrag.current.active = false
    setGalleryDragging(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    const maxScroll = gallery.scrollWidth - gallery.clientWidth
    const nearestPage = maxScroll > 0
      ? Math.round((gallery.scrollLeft / maxScroll) * (GALLERY_PAGE_COUNT - 1))
      : 0
    moveGallery(nearestPage)
  }

  return (
    <div className="site-shell" ref={root}>
      <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}${lightNav ? ' navbar--light' : ''}`}>
        <nav className="navbar__inner" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Novu home" onClick={closeMenu}>
            novu
          </a>

          <div className="navbar__actions">
            <div className="navbar__desktop-links">
              <a className="nav-link" href="#features">Features</a>
              <a className="nav-link" href="#faq">FAQ</a>
            </div>

            <a className="button button--primary navbar__cta" href="https://apps.apple.com/app/novu-voice-planner-to-do/id6761002245" target="_blank" rel="noreferrer">
              <ArrowDownToLine aria-hidden="true" size={15} strokeWidth={2.1} />
              <span>Download App</span>
            </a>

            <button
              className="button button--ghost navbar__menu-button"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
            </button>
          </div>
        </nav>

        <div
          className={`mobile-navigation${menuOpen ? ' mobile-navigation--open' : ''}`}
          id="mobile-navigation"
          aria-hidden={!menuOpen}
        >
          <a className="nav-link" href="#features" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>Features</a>
          <a className="nav-link" href="#faq" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>FAQ</a>
        </div>
      </header>

      <main>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <img
            className="hero__background"
            src="/assets/hero-background.png"
            alt=""
            aria-hidden="true"
          />
          <div className="hero__content">
            <h1 className="hero__title" id="hero-title">
              <span className="hero-line">Talk your day.</span>
              <span className="hero-line hero-line--serif">Own your time.</span>
            </h1>
            <p className="hero-copy">
              Speak freely about your day. Novu turns your thoughts into tasks,
              helps you focus on what matters, and reflects it back to you.
            </p>
            <a className="button button--primary hero-cta" id="download" href="https://apps.apple.com/app/novu-voice-planner-to-do/id6761002245" target="_blank" rel="noreferrer">
              <ArrowDownToLine aria-hidden="true" size={18} strokeWidth={2.25} />
              <span>Download App</span>
            </a>
          </div>
          <div className="hero__scroll-cue" aria-hidden="true">
            <span>Scroll to explore</span>
            <span className="hero__scroll-line" />
          </div>
        </section>

        <section className="features" id="features" aria-labelledby="features-title">
          <div className="features__stage">
            <h2 className="sr-only" id="features-title">How Novu organizes your day</h2>
            <div className="feature-phone" aria-label="Novu daily planner interface">
              <video
                className="feature-phone__video"
                ref={phoneVideoRef}
                src="/assets/novu-phone-scroll.mp4"
                muted
                playsInline
                preload="auto"
                onLoadedMetadata={(event) => {
                  const trigger = ScrollTrigger.getById('features-phone-scroll')
                  event.currentTarget.currentTime = (trigger?.progress ?? 0) * PHONE_SCROLL_VIDEO_DURATION
                }}
                aria-label="Novu app interface changing through four planning states"
              />
            </div>

            {FEATURE_SCENES.map((scene, index) => (
              <article className={`feature-scene feature-scene--${index + 1}`} key={index}>
                <h3>{scene.title}</h3>
                <p>{scene.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="highlights" aria-labelledby="highlights-title">
          <h2 className="sr-only" id="highlights-title">More ways Novu supports your day</h2>
          <div
            className={`highlights__viewport${galleryDragging ? ' highlights__viewport--dragging' : ''}`}
            ref={galleryRef}
            role="region"
            aria-label="Novu feature carousel"
            onScroll={updateGalleryPage}
            onPointerDown={startGalleryDrag}
            onPointerMove={dragGallery}
            onPointerUp={finishGalleryDrag}
            onPointerCancel={finishGalleryDrag}
            onDragStart={(event) => event.preventDefault()}
          >
            <div className="highlights__track">
              {HIGHLIGHTS.map((highlight) => (
                <article className={`highlight-card highlight-card--${highlight.variant}`} key={highlight.title}>
                  <img className="highlight-card__image" src={highlight.image} alt={highlight.alt} />
                  <div className="highlight-card__copy">
                    <h3>{highlight.title}</h3>
                    <p>{highlight.description}</p>
                  </div>

                  {highlight.variant === 'photo' && (
                    <div className="highlight-wave" aria-hidden="true">
                      {Array.from({ length: 18 }).map((_, barIndex) => <span key={barIndex} />)}
                    </div>
                  )}

                  {highlight.variant === 'priority' && (
                    <ul className="priority-preview" aria-label="Three daily priorities">
                      <li><span>Write a report</span><strong>Work</strong></li>
                      <li><span>Call Alex</span><strong>Personal</strong></li>
                      <li><span>Go to the gym</span><strong>Health</strong></li>
                    </ul>
                  )}

                  {highlight.variant === 'watch' && (
                    <img className="highlight-card__watch" src="/assets/apple-watch.png" alt="Novu priorities on Apple Watch" />
                  )}
                </article>
              ))}
            </div>
          </div>

          <div className="highlights__controls" aria-label="Highlight carousel controls">
            <button type="button" onClick={() => moveGallery(galleryPage - 1)} disabled={galleryPage === 0} aria-label="Previous highlights">
              <ChevronLeft aria-hidden="true" size={19} />
            </button>
            <span aria-live="polite">{galleryPage + 1} / {GALLERY_PAGE_COUNT}</span>
            <button type="button" onClick={() => moveGallery(galleryPage + 1)} disabled={galleryPage === GALLERY_PAGE_COUNT - 1} aria-label="Next highlights">
              <ChevronRight aria-hidden="true" size={19} />
            </button>
          </div>
        </section>
        <section className="anchor-section" id="faq" aria-label="FAQ section anchor" />
      </main>
    </div>
  )
}

export default App
