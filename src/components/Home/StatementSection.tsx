import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./StatementSection.css";

gsap.registerPlugin(ScrollTrigger);

const publicUrl = import.meta.env.BASE_URL;
const VIDEO_SRC = `${publicUrl}vid/shambala-demo-vid.mp4`;
const FALLBACK_ASPECT = 16 / 9;

const StatementSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const axisRef = useRef<HTMLDivElement>(null);
  const displayRef = useRef<HTMLHeadingElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const pillVideoRef = useRef<HTMLVideoElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const layerVideoRef = useRef<HTMLVideoElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const overRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const axis = axisRef.current;
    const display = displayRef.current;
    const meta = metaRef.current;
    const pill = pillRef.current;
    const pillVideo = pillVideoRef.current;
    const layer = layerRef.current;
    const layerVideo = layerVideoRef.current;
    const shade = shadeRef.current;
    const over = overRef.current;
    if (
      !section || !stage || !axis || !display || !meta || !pill ||
      !pillVideo || !layer || !layerVideo || !shade || !over
    ) {
      return;
    }

    const geo = { W: 0, H: 0, x: 0, y: 0, w: 0, h: 0, r: 0, vw: 0, vh: 0 };
    const state = { expand: 0 };

    const measure = () => {
      const s = stage.getBoundingClientRect();
      const p = pill.getBoundingClientRect();
      const d = display.getBoundingClientRect();
      geo.W = s.width;
      geo.H = s.height;
      geo.x = p.left - s.left;
      geo.y = p.top - s.top;
      geo.w = p.width;
      geo.h = p.height;
      geo.r = p.height / 2;

      const aspect =
        layerVideo.videoWidth && layerVideo.videoHeight
          ? layerVideo.videoWidth / layerVideo.videoHeight
          : FALLBACK_ASPECT;
      geo.vw = Math.max(geo.W, geo.H * aspect);
      geo.vh = geo.vw / aspect;
      layerVideo.style.width = `${geo.vw}px`;
      layerVideo.style.height = `${geo.vh}px`;

      axis.style.setProperty("--gap-top", `${d.top - s.top - 16}px`);
      axis.style.setProperty("--gap-bottom", `${d.bottom - s.top + 16}px`);
    };

    // The layer starts exactly on the inline pill: clip window = pill rect, video scaled to cover it.
    const render = () => {
      const p = state.expand;
      const q = 1 - p;
      const left = geo.x * q;
      const top = geo.y * q;
      const w = geo.w + (geo.W - geo.w) * p;
      const h = geo.h + (geo.H - geo.h) * p;
      const right = Math.max(0, geo.W - left - w);
      const bottom = Math.max(0, geo.H - top - h);
      const scale = Math.max(w / geo.vw, h / geo.vh);
      const cx = left + w / 2 - geo.W / 2;
      const cy = top + h / 2 - geo.H / 2;

      layer.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round ${geo.r * q}px)`;
      layerVideo.style.transform = `translate(-50%, -50%) translate3d(${cx}px, ${cy}px, 0) scale(${scale})`;
    };

    const refreshGeometry = () => {
      measure();
      render();
    };

    let pillPlaying = false;
    let layerPlaying = false;
    let inView = false;

    const syncPlayback = (progress: number) => {
      const wantPill = inView && progress < 0.3;
      const wantLayer = inView && progress > 0.06;
      if (wantPill !== pillPlaying) {
        pillPlaying = wantPill;
        if (wantPill) void pillVideo.play().catch(() => {});
        else pillVideo.pause();
      }
      if (wantLayer !== layerPlaying) {
        layerPlaying = wantLayer;
        if (wantLayer) void layerVideo.play().catch(() => {});
        else layerVideo.pause();
      }
    };

    let loaded = false;
    let trigger: ScrollTrigger | undefined;

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !loaded) {
          loaded = true;
          pillVideo.preload = "auto";
          layerVideo.preload = "auto";
          pillVideo.load();
          layerVideo.load();
        }
        syncPlayback(trigger?.progress ?? 0);
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(section);

    layerVideo.addEventListener("loadedmetadata", refreshGeometry);
    document.fonts?.ready.then(refreshGeometry);

    const ctx = gsap.context(() => {
      gsap.set(layer, { autoAlpha: 0 });
      gsap.set(shade, { opacity: 0 });
      gsap.set(over, { autoAlpha: 0, y: 60 });
      refreshGeometry();

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          onRefresh: refreshGeometry,
          onUpdate: (self) => syncPlayback(self.progress),
        },
      });
      trigger = tl.scrollTrigger;

      tl.to(layer, { autoAlpha: 1, duration: 0.03, ease: "none" }, 0.06)
        .to(
          state,
          { expand: 1, duration: 0.4, ease: "power2.inOut", onUpdate: render },
          0.06,
        )
        .to([display, meta], { autoAlpha: 0, duration: 0.12, ease: "power1.out" }, 0.06)
        .to(shade, { opacity: 0.42, duration: 0.14, ease: "none" }, 0.42)
        .to(over, { autoAlpha: 1, y: 0, duration: 0.16, ease: "power2.out" }, 0.48)
        .to({}, { duration: 0.36 });
    }, section);

    return () => {
      io.disconnect();
      layerVideo.removeEventListener("loadedmetadata", refreshGeometry);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="stm" aria-label="Our essence">
      <div ref={stageRef} className="stm-stage">
        <div ref={axisRef} className="stm-axis" aria-hidden="true" />

        <div className="stm-head stm-label">
          <span>01 · Our Essence</span>
          <span>Shambala Homes</span>
        </div>

        <h2 ref={displayRef} className="stm-display">
          We don’t build{" "}
          <span ref={pillRef} className="stm-pill stm-pill--l">
            <video
              ref={pillVideoRef}
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            >
              <source src={VIDEO_SRC} type="video/mp4" />
            </video>
          </span>{" "}
          houses to live in.
          <br className="stm-br" /> We shape{" "}
          <span className="stm-pill stm-pill--s">
            <img
              src={`${publicUrl}images/home/foundation-craftsmanship.webp`}
              alt="Hands fitting a timber joint"
              loading="lazy"
              decoding="async"
            />
          </span>{" "}
          homes you{" "}
          <span className="stm-pill stm-pill--m">
            <img
              src={`${publicUrl}images/home/essence-desktop.webp`}
              alt="Living space opening to a subtropical garden"
              loading="lazy"
              decoding="async"
            />
          </span>{" "}
          feel.
        </h2>

        <div ref={metaRef} className="stm-meta">
          <span className="stm-label stm-meta-label">
            Climate-responsive design
            <br />
            <span className="stm-muted">Built for Queensland living</span>
          </span>
          <p className="stm-body">
            Spaces that are not just lived in, but felt. Every element is
            curated to inspire connection, serenity and belonging, from the way
            light moves through a room to the textures you brush past each
            morning.
          </p>
          <Link to="/about" className="stm-label stm-meta-link">
            Get to know us →
          </Link>
        </div>

        <div ref={layerRef} className="stm-layer">
          <video
            ref={layerVideoRef}
            className="stm-layer-video"
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src={VIDEO_SRC} type="video/mp4" />
          </video>
          <div ref={shadeRef} className="stm-shade" />
          <div ref={overRef} className="stm-over">
            <div className="stm-label stm-split">
              <span>Shambala Homes · Queensland</span>
              <span>Precision · Artistry</span>
            </div>
            <p className="stm-display stm-display--over">
              A home is not a place.
              <br />
              <span className="stm-tone">It is a feeling.</span>
            </p>
            <div className="stm-label stm-split">
              <span>Light · Texture · Proportion · How a room makes you feel</span>
              <Link to="/services" className="stm-over-link">
                Explore our services →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatementSection;
