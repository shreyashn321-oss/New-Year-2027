
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import "./Welcome.css";

function Welcome() {
  const [stage, setStage] = useState("welcome");
  const [giftOpened, setGiftOpened] = useState(false);

  const contentRef = useRef(null);
  const giftRef = useRef(null);
  const giftScreenRef = useRef(null);
  const messageRef = useRef(null);
  const endingRef = useRef(null);

  const stars = useMemo(
    () =>
      Array.from({ length: 65 }, (_, i) => ({
        id: i,
        left: `${(i * 37.7) % 100}%`,
        top: `${(i * 61.3) % 100}%`,
        delay: `${(i % 9) * 0.4}s`,
        duration: `${2 + (i % 5)}s`,
      })),
    []
  );

  useEffect(() => {
    if (stage !== "welcome") return;

    const tl = gsap.timeline();

    tl.fromTo(".welcome-label", { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 1 })
      .fromTo(".welcome-title", { opacity: 0, y: 50, scale: 0.85 }, { opacity: 1, y: 0, scale: 1, duration: 1.3 }, "-=0.4")
      .fromTo(".welcome-description", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.5")
      .fromTo(".surprise-btn", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.8 }, "-=0.3");

    return () => tl.kill();
  }, [stage]);

  const goToGift = () => {
    gsap.to(contentRef.current, {
      opacity: 0,
      y: -35,
      duration: 0.6,
      onComplete: () => setStage("gift"),
    });
  };

  useEffect(() => {
    if (stage !== "gift") return;

    const tl = gsap.timeline();

    tl.fromTo(".gift-heading", { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.9 })
      .fromTo(giftRef.current, { opacity: 0, scale: 0.5, y: 60 }, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.2,
        ease: "back.out(1.5)",
      }, "-=0.3")
      .fromTo(".gift-instruction", { opacity: 0 }, { opacity: 1, duration: 0.8 }, "-=0.4");

    const floatTween = gsap.to(giftRef.current, {
      y: -12,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1.5,
    });

    return () => {
      tl.kill();
      floatTween.kill();
    };
  }, [stage]);

  useEffect(() => {
    if (stage !== "gift" || !giftOpened) return;

    const animation = gsap.fromTo(
      ".gift-content",
      { opacity: 0, y: 25, visibility: "hidden" },
      {
        opacity: 1,
        y: -15,
        visibility: "visible",
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
      }
    );

    return () => animation.kill();
  }, [stage, giftOpened]);

  useEffect(() => {
    if (stage !== "message") return;

    const tl = gsap.timeline();

    tl.fromTo(".message-eyebrow", { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.7 })
      .fromTo(".message-card", { opacity: 0, y: 55, scale: 0.92 }, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.1,
        ease: "power3.out",
      }, "-=0.2")
      .fromTo(".message-greeting", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6 }, "-=0.4")
      .fromTo(".message-line", { opacity: 0, y: 15 }, {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.2,
        ease: "power2.out",
      }, "-=0.2")
      .fromTo(".message-signature", { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.1")
      .fromTo(".message-next-btn", { opacity: 0, y: 20 }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      }, "+=0.3");

    return () => tl.kill();
  }, [stage]);

  useEffect(() => {
    if (stage !== "ending") return;

    const tl = gsap.timeline();

    tl.fromTo(".ending-eyebrow", { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.8 })
      .fromTo(".ending-star", { opacity: 0, scale: 0, rotate: -90 }, {
        opacity: 1,
        scale: 1,
        rotate: 0,
        duration: 1,
        ease: "back.out(2)",
      }, "-=0.2")
      .fromTo(".ending-title", { opacity: 0, y: 35, scale: 0.9 }, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.1,
        ease: "power3.out",
      }, "-=0.3")
      .fromTo(".ending-description", { opacity: 0, y: 20 }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
      }, "-=0.3")
      .fromTo(".ending-signature", { opacity: 0, y: 15 }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
      }, "-=0.2")
      .fromTo(".replay-btn", { opacity: 0, y: 20 }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
      }, "-=0.2");

    return () => tl.kill();
  }, [stage]);

  const openGift = () => {
    if (giftOpened) return;

    setGiftOpened(true);

    const tl = gsap.timeline();

    tl.to(".gift-lid", {
      rotateX: -125,
      y: -55,
      duration: 0.8,
      ease: "power3.inOut",
    }).to(".gift-light", {
      opacity: 1,
      scale: 2,
      duration: 0.7,
    }, "-=0.5");
  };

  const goToMessage = () => {
    gsap.to(giftScreenRef.current, {
      opacity: 0,
      scale: 0.96,
      y: -25,
      duration: 0.65,
      ease: "power2.inOut",
      onComplete: () => setStage("message"),
    });
  };

  const goToEnding = () => {
    gsap.to(messageRef.current, {
      opacity: 0,
      y: -30,
      scale: 0.97,
      duration: 0.7,
      ease: "power2.inOut",
      onComplete: () => setStage("ending"),
    });
  };

  const replaySurprise = () => {
    gsap.to(endingRef.current, {
      opacity: 0,
      scale: 0.95,
      duration: 0.6,
      ease: "power2.inOut",
      onComplete: () => {
        setGiftOpened(false);
        setStage("welcome");
      },
    });
  };

  return (
    <section className="welcome">
      <div className="aurora aurora-one"></div>
      <div className="aurora aurora-two"></div>
      <div className="aurora aurora-three"></div>
      <div className="ambient-glow"></div>

      <div className="star-layer">
        {stars.map((star) => (
          <span
            key={star.id}
            className="star"
            style={{
              left: star.left,
              top: star.top,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      {stage === "welcome" && (
        <div className="welcome-content" ref={contentRef}>
          <div className="welcome-label">A LITTLE SURPRISE FOR YOU</div>

          <h1 className="welcome-title">
            Hey, Dear
            <br />
            <span>Friend!</span>
          </h1>

          <p className="welcome-description">
            Before this year begins, I have something
            <br />
            beautiful waiting for you...
          </p>

          <button className="surprise-btn" onClick={goToGift}>
            Open Your Surprise <span>✧</span>
          </button>

          <div className="bottom-text">MADE WITH A LITTLE MAGIC</div>
        </div>
      )}

      {stage === "gift" && (
        <div className="gift-screen" ref={giftScreenRef}>
          <div className="gift-heading">
            <span>✦</span>
            A SPECIAL GIFT FOR YOU
            <span>✦</span>
          </div>

          <h2 className="gift-title">
            Something Magical
            <br />
            <span>Is Waiting For You</span>
          </h2>

          <div className="gift-area">
            <div className="gift-light"></div>

            <div
              className={`gift-box ${giftOpened ? "opened" : ""}`}
              ref={giftRef}
              onClick={openGift}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openGift();
                }
              }}
              aria-label="Open your surprise gift"
            >
              <div className="gift-body">
                <div className="gift-ribbon-vertical"></div>
                <div className="gift-ribbon-horizontal"></div>
                <div className="gift-bow">
                  <span></span>
                  <span></span>
                </div>
              </div>

              <div className="gift-lid">
                <div className="lid-ribbon"></div>
              </div>
            </div>
          </div>

          {!giftOpened && (
            <p className="gift-instruction">
              Tap the gift to unlock your surprise
            </p>
          )}

          {giftOpened && (
            <div className="gift-content">
              <div className="gift-sparkle">✧</div>

              <h2>A New Year, A New Beginning!</h2>

              <p>
                Some surprises are worth waiting for.
                <br />
                And this one is just for you!
              </p>

              <button className="message-open-btn" onClick={goToMessage}>
                Read My Message <span>→</span>
              </button>
            </div>
          )}
        </div>
      )}

      {stage === "message" && (
        <div className="message-screen" ref={messageRef}>
          <div className="message-eyebrow">
            <span></span>
            A NOTE JUST FOR YOU
            <span></span>
          </div>

          <div className="message-card">
            <div className="card-top-line"></div>

            <div className="message-card-inner">
              <div className="message-card-label">A LITTLE SOMETHING</div>

              <h2 className="message-title">
                A Little
                <br />
                <span>Message</span>
              </h2>

              <div className="message-divider">
                <span></span>
                <i></i>
                <span></span>
              </div>

              <div className="message-body">
                <p className="message-greeting">Hey Dear Friend!</p>

                <p className="message-line">Happy New Year 2027!</p>

                <p className="message-line">
                  Another year, more fun, more memories and obviously more silly conversations!
                </p>

                <p className="message-line">
                  Hope this year brings you lots of happiness, success and everything you're wishing for.
                </p>

                <p className="message-line">
                  Stay the same, keep smiling and don't forget to trouble everyone around you!
                </p>

                <p className="message-line message-final">
                  Have an amazing year ahead!
                </p>
              </div>

              <div className="message-signature">
                <span className="signature-line"></span>
                <span>With Best Wishes</span>
              </div>
            </div>

            <div className="card-bottom-glow"></div>
          </div>

          <div className="message-footer">
            MADE WITH CARE · NEW YEAR 2027
          </div>

          <button className="message-next-btn" onClick={goToEnding}>
            One Last Thing... <span>✧</span>
          </button>
        </div>
      )}

      {stage === "ending" && (
        <div className="ending-screen" ref={endingRef}>
          <div className="ending-eyebrow">
            THE BEGINNING OF SOMETHING NEW
          </div>

          <div className="ending-star">✧</div>

          <h1 className="ending-title">
            Wishing You
            <br />
            <span>An Amazing 2027!</span>
          </h1>

          <p className="ending-description">
            May this year be filled with beautiful moments,
            <br />
            unexpected happiness and memories worth keeping.
          </p>

          <div className="ending-divider">
            <span></span>
            <i></i>
            <span></span>
          </div>

          <div className="ending-signature">
            <span>Stay Awesome. Keep Shining.</span>
            <strong>Made Just for You</strong>
          </div>

          <button className="replay-btn" onClick={replaySurprise}>
            Replay Surprise <span>↻</span>
          </button>

          <div className="ending-footer">
            HERE'S TO A WONDERFUL YEAR AHEAD · 2027
          </div>
        </div>
      )}
    </section>
  );
}

export default Welcome;
