import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./FallingTextVideoComponent.css";

gsap.registerPlugin(ScrollTrigger);

const FRAME_RADIUS = 20;

interface FallingTextVideoComponentProps {
  leftText?: string;
  rightText?: string;
  videoSrc?: string;
}

const FallingTextVideoComponent: React.FC<FallingTextVideoComponentProps> = ({
  leftText = "Design",
  rightText = "Philosophy",
  videoSrc = `${import.meta.env.BASE_URL}vid/shambala-demo-vid.mp4`,
}) => {
  const wrapperRef = useRef<HTMLElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const textLeftRef = useRef<HTMLDivElement>(null);
  const textRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = videoContainerRef.current;
    const frame = frameRef.current;
    const textContainer = textContainerRef.current;
    const textLeft = textLeftRef.current;
    const textRight = textRightRef.current;
    if (!wrapper || !stage || !frame || !textContainer || !textLeft || !textRight) {
      return;
    }

    // Force video play on mobile
    const handleVideoLoad = async () => {
      if (videoRef.current) {
        try {
          // Remove controls to hide play button
          videoRef.current.controls = false;
          videoRef.current.setAttribute('webkit-playsinline', 'true');
          videoRef.current.setAttribute('playsinline', 'true');
          
          // Try to play the video
          await videoRef.current.play();
        } catch (error) {
          console.log('Video autoplay prevented:', error);
          
          // If autoplay fails, add a one-time click handler to start video
          const handleFirstInteraction = async () => {
            try {
              if (videoRef.current) {
                await videoRef.current.play();
                document.removeEventListener('touchstart', handleFirstInteraction);
                document.removeEventListener('click', handleFirstInteraction);
              }
            } catch (e) {
              console.log('Failed to play video on interaction:', e);
            }
          };
          
          document.addEventListener('touchstart', handleFirstInteraction, { once: true });
          document.addEventListener('click', handleFirstInteraction, { once: true });
        }
      }
    };

    // Defer the video until it is nearly on screen.
    //
    // This section sits below the fold, so there is no reason to spend the
    // initial page load on a multi-megabyte clip. The element ships with
    // preload="metadata" and no autoPlay attribute — autoPlay would make the
    // browser fetch eagerly regardless of preload — and we only switch to
    // preload="auto" and start playback once it approaches the viewport.
    //
    // Gate on `canplay` (readyState 2) rather than `canplaythrough` (3):
    // "through" waits for enough buffer to finish the whole clip uninterrupted,
    // which is a long wait for no benefit on a silent looping background.
    const video = videoRef.current;
    let started = false;

    const startIfReady = () => {
      if (!video) return;
      if (video.readyState >= 2) {
        handleVideoLoad();
      } else {
        video.addEventListener('canplay', handleVideoLoad, { once: true });
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!video) return;
          if (entry.isIntersecting) {
            if (!started) {
              started = true;
              video.preload = 'auto';
              video.load();
              startIfReady();
            } else {
              void video.play().catch(() => {});
            }
          } else if (started) {
            // Offscreen playback burns CPU and battery for nothing.
            video.pause();
          }
        });
      },
      // Start fetching a little before it scrolls in, so it is running by the
      // time the section is actually visible.
      { rootMargin: '300px 0px' },
    );

    if (video) io.observe(video);

    const box = { W: 0, H: 0, x: 0, y: 0, w: 0, h: 0 };
    const reveal = { progress: 0 };

    const measure = () => {
      const stageRect = stage.getBoundingClientRect();
      const frameRect = frame.getBoundingClientRect();
      box.W = stageRect.width;
      box.H = stageRect.height;
      box.x = frameRect.left - stageRect.left;
      box.y = frameRect.top - stageRect.top;
      box.w = frameRect.width;
      box.h = frameRect.height;
    };

    // Only the clip window animates; the full-screen video underneath never moves or resizes.
    const render = () => {
      const q = 1 - reveal.progress;
      const top = box.y * q;
      const left = box.x * q;
      const bottom = (box.H - box.y - box.h) * q;
      const right = (box.W - box.x - box.w) * q;
      stage.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round ${FRAME_RADIUS * q}px)`;
    };

    const refreshGeometry = () => {
      measure();
      render();
    };

    refreshGeometry();

    const ctx = gsap.context(() => {
      gsap.set(textLeft, { xPercent: -150, opacity: 0 });
      gsap.set(textRight, { xPercent: 150, opacity: 0 });

      gsap.to([textLeft, textRight], {
        xPercent: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: wrapper,
          start: "top 70%",
          toggleActions: "play reverse play reverse",
        },
      });

      // Pinning is handled by native position: sticky in CSS, which never jitters like JS pinning can.
      gsap
        .timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
            onRefresh: refreshGeometry,
          },
        })
        .to(
          reveal,
          { progress: 1, duration: 0.6, ease: "power2.inOut", onUpdate: render },
          0,
        )
        .to(textContainer, { opacity: 0, duration: 0.6, ease: "power2.inOut" }, 0)
        .to(textLeft, { x: -500, duration: 0.6, ease: "power2.inOut" }, 0)
        .to(textRight, { x: 500, duration: 0.6, ease: "power2.inOut" }, 0)
        .to({}, { duration: 0.3 });
    }, wrapper);

    return () => {
      io.disconnect();
      video?.removeEventListener('canplay', handleVideoLoad);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={wrapperRef} className="ftv-video-wrapper">
      <div className="ftv-video-content">
        {/* Top big headings */}
        <div ref={textContainerRef} className="ftv-text-container">
          <div ref={textLeftRef} className="ftv-text-left">
            {leftText}
          </div>
          <div ref={textRightRef} className="ftv-text-right">
            {rightText}
          </div>
        </div>

        <div ref={frameRef} className="ftv-video-frame" aria-hidden="true" />

        <div ref={videoContainerRef} className="ftv-video-container">
          {/* No autoPlay and preload="metadata" on purpose — both are what keep
              this off the initial page load. An IntersectionObserver above
              upgrades preload and starts playback as it scrolls into view. */}
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            controls={false}
            preload="metadata"
            webkit-playsinline="true"
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Scroll down indicator */}
        <div className="ftv-bottom-text">
          <div className="ftv-scroll-down-indicator">
            <div className="ftv-scroll-arrow">
              <span>↓</span>
            </div>
            <div className="ftv-scroll-text">Scroll</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FallingTextVideoComponent;
