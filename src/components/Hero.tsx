import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../lib/scroll";
import { canRun3D, reducedMotion } from "../lib/device";
import { heroState } from "../three/state";
import { services } from "../content";
import "./hero.css";

const HeroScene = lazy(() => import("../three/HeroScene"));

const LINES = ["Complex,", "made", "cinematic."];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(!canRun3D);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      // Short entrance: lines rise, meta fades. No preloader.
      if (!reducedMotion) {
        gsap.from(".hero__line > span", { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.08, delay: 0.1 });
        gsap.from(".hero__fade", { opacity: 0, y: 16, duration: 0.9, ease: "power3.out", delay: 0.45, stagger: 0.06 });
      }
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (st) => (heroState.progress = st.progress),
        },
      });
      tl.to(".hero__copy", { yPercent: -18, opacity: 0, ease: "none", duration: 0.16 }, 0)
        .to(".hero__meta", { opacity: 0, ease: "none", duration: 0.25 }, 0)
        .to(".hero__still", { scale: 1.6, opacity: 0, ease: "none", duration: 1 }, 0)
        .fromTo(".hero__end", { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: "none", duration: 0.15 }, 0.5)
        .to(".hero__end", { opacity: 0, ease: "none", duration: 0.1 }, 0.88)
        .to(".hero__shade", { opacity: 1, ease: "none", duration: 0.12 }, 0.88);
    }, el);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => {
      ctx.revert();
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (ready) ScrollTrigger.refresh();
  }, [ready]);

  return (
    <section id="top" ref={root} className="hero" aria-label="Introduction">
      <div className="hero__stage">
        <div className={`hero__gl ${ready ? "is-ready" : ""}`} aria-hidden="true">
          {canRun3D ? (
            <Suspense fallback={null}>
              <HeroScene active={inView} onReady={() => setReady(true)} />
            </Suspense>
          ) : null}
        </div>
        {/* Blender render: shown instantly, and kept as the fallback on weaker devices */}
        <img
          className={`hero__still ${canRun3D && ready ? "is-hidden" : ""}`}
          src="/img/camera-still.webp"
          alt=""
          width={1600}
          height={1000}
          fetchPriority="high"
        />

        <div className="hero__copy wrap">
          <p className="label hero__fade">
            <b>Supercut Studios</b> — Corporate video & visual communication
          </p>
          <h1 className="hero__title display">
            {LINES.map((l, i) => (
              <span key={l} className={`hero__line hero__line--${i}`}>
                <span>{l}</span>
              </span>
            ))}
          </h1>
          <div className="hero__bottom">
            <p className="hero__sub hero__fade">
              Corporate films, explainers, industrial, training and animated video for enterprises with something hard to explain.
            </p>
            <div className="hero__ctas hero__fade">
              <a href="#contact" className="btn">
                <span>Get a free concept</span>
                <span className="dot" aria-hidden="true">→</span>
              </a>
              <a href="#work" className="btn btn--ghost">
                <span>See the work</span>
              </a>
            </div>
          </div>
        </div>

        <nav className="hero__meta wrap hero__fade" aria-label="What we make">
          <p className="hero__lens">One lens.<br /><em>Five ways to tell it.</em></p>
          <ul className="hero__types">
            {services.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#service-${s.id}`}
                  // Services owns the pinned scroll maths, so it does the jump and opens the row.
                  onClick={(e) => {
                    e.preventDefault();
                    window.dispatchEvent(new CustomEvent("service:open", { detail: i }));
                  }}
                >
                  <span>0{i + 1}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="hero__end display" aria-hidden="true">
          Every part<br />has a purpose.
        </p>
        <div className="hero__shade" aria-hidden="true" />
      </div>
    </section>
  );
}
