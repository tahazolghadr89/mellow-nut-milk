import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Bottle from "./components/Bottle";
import { NUT_COMPONENTS } from "./components/Nuts";
import { FLAVORS } from "./data";

const EASE = [0.22, 1, 0.36, 1];
const COUNT = FLAVORS.length;
const NAV_LINKS = ["Products", "About", "Partnership", "Contact"];

const WORD_VARIANTS = {
  enter: (dir) => ({ opacity: 0, x: dir * 220 }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.82, ease: EASE },
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir * -180,
    transition: { duration: 0.46, ease: [0.45, 0, 0.55, 1] },
  }),
};

function BottleMark() {
  return (
    <svg
      viewBox="0 0 24 40"
      className="h-[32px] w-auto sm:h-[36px]"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="7.6" y="1.2" width="8.8" height="6.4" rx="1.6" fill="currentColor" />
      <path
        d="M9 8h6v4.2c0 .8.3 1.4.9 2 2.3 2 3.6 4.7 3.6 8v12.6c0 2-1.6 3.7-3.6 3.7H8.1c-2 0-3.6-1.7-3.6-3.7V22.2c0-3.3 1.3-6 3.6-8 .6-.6.9-1.2.9-2V8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[21px] w-[21px]"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M5.9 8.1h12.2l.9 11.2a1.5 1.5 0 0 1-1.5 1.6H6.5A1.5 1.5 0 0 1 5 19.3L5.9 8.1Z"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <path
        d="M8.9 8.1V6.6a3.1 3.1 0 0 1 6.2 0v1.5"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Chevron({ direction }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d={direction === "left" ? "M14.2 5.2 7.4 12l6.8 6.8" : "M9.8 5.2 16.6 12l-6.8 6.8"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FloatingNut({ nut, direction }) {
  const Asset = NUT_COMPONENTS[nut.kind];
  const idleDuration = nut.idleDuration ?? 5.8;
  const idleDelay = -(((nut.depth ?? 0.6) * 2.3 + (nut.delay ?? 0) * 7) % idleDuration);

  const variants = {
    enter: (dir) => ({
      opacity: 0,
      x: dir * (130 + nut.depth * 120),
      y: 14 * nut.depth,
      scale: 0.55,
      rotate: nut.rot - dir * 30,
    }),
    center: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate: nut.rot,
      transition: {
        duration: 0.82,
        ease: EASE,
        delay: (nut.delay ?? 0) + (1.15 - nut.depth) * 0.05,
      },
    },
    exit: (dir) => ({
      opacity: 0,
      x: dir * -(110 + nut.depth * 110),
      y: -12 * nut.depth,
      scale: 0.58,
      rotate: nut.rot + dir * 26,
      transition: { duration: 0.48, ease: [0.45, 0, 0.55, 1] },
    }),
  };

  return (
    <motion.div
      className="nut"
      style={nut.style}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <div
        className="nut-inner"
        style={{
          filter: `blur(${nut.blur}px)`,
          "--idle-y": `${nut.idleY ?? 9}px`,
          "--idle-rot": `${nut.idleRot ?? 2.5}deg`,
          "--idle-duration": `${idleDuration}s`,
          "--idle-delay": `${idleDelay.toFixed(2)}s`,
        }}
      >
        <Asset className="nut-svg" />
      </div>
    </motion.div>
  );
}

export default function App() {
  const [[index, direction], setSlide] = useState([0, 0]);
  const [bagCount, setBagCount] = useState(0);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const flavor = FLAVORS[index];
  const prevFlavor = FLAVORS[(index - 1 + COUNT) % COUNT];
  const nextFlavor = FLAVORS[(index + 1) % COUNT];

  const changeFlavor = useCallback((step) => {
    setSlide(([current]) => [(current + step + COUNT) % COUNT, step]);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        changeFlavor(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        changeFlavor(-1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [changeFlavor]);

  useEffect(() => {
    return () => clearTimeout(toastTimer.current);
  }, []);

  const showToast = (message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  };

  const addToBag = () => {
    setBagCount((count) => count + 1);
    showToast(`${flavor.name} added to bag`);
  };

  const openBag = () => {
    if (bagCount === 0) {
      showToast("Your bag is empty");
      return;
    }
    showToast(`${bagCount} item${bagCount === 1 ? "" : "s"} in your bag`);
  };

  return (
    <motion.main
      className="showcase relative w-full overflow-hidden font-sans text-[#1a1a1a]"
      animate={{ backgroundColor: flavor.bg }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <h1 className="sr-only">
        Mellow plant-based nut milk — {flavor.name}, 0.5 liter
      </h1>
      <p className="sr-only" aria-live="polite">
        {flavor.name} selected
      </p>

      {/* Back layer: giant display word */}
      <div className="giant-word-layer" aria-hidden="true">
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.div
            key={flavor.id}
            custom={direction}
            variants={WORD_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 flex items-center justify-center will-change-transform"
          >
            <span
              className="giant-word"
              style={{ "--word-size": flavor.wordSize, color: flavor.ink }}
            >
              {flavor.word}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Middle layer: anchored bottle */}
      <Bottle flavor={flavor} direction={direction} />

      {/* Front layer: floating nuts with depth of field */}
      <div className="nut-layer" aria-hidden="true">
        <AnimatePresence initial={false} custom={direction} mode="sync">
          {flavor.nuts.map((nut, nutIndex) => (
            <FloatingNut
              key={`${flavor.id}-${nutIndex}`}
              nut={nut}
              direction={direction}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Carousel arrows */}
      <div className="arrow-wrap left">
        <motion.button
          type="button"
          className="carousel-arrow"
          aria-label={`Previous flavor: ${prevFlavor.name}`}
          onClick={() => changeFlavor(-1)}
          whileHover={{ scale: 1.08, y: -1 }}
          whileTap={{ scale: 0.92, y: 1 }}
          transition={{ type: "spring", stiffness: 430, damping: 26 }}
        >
          <Chevron direction="left" />
        </motion.button>
      </div>
      <div className="arrow-wrap right">
        <motion.button
          type="button"
          className="carousel-arrow"
          aria-label={`Next flavor: ${nextFlavor.name}`}
          onClick={() => changeFlavor(1)}
          whileHover={{ scale: 1.08, y: -1 }}
          whileTap={{ scale: 0.92, y: 1 }}
          transition={{ type: "spring", stiffness: 430, damping: 26 }}
        >
          <Chevron direction="right" />
        </motion.button>
      </div>

      {/* Primary call to action */}
      <div className="cta-wrap">
        <motion.button
          type="button"
          className="cta-btn"
          aria-label={`Add ${flavor.name} to bag`}
          onClick={addToBag}
          style={{ boxShadow: "0 3px 0 #1a1a1a" }}
          whileHover={{ y: 2, boxShadow: "0 1px 0 #1a1a1a" }}
          whileTap={{ y: 3, boxShadow: "0 0 0 #1a1a1a" }}
          transition={{ type: "spring", stiffness: 540, damping: 30, mass: 0.55 }}
        >
          Shop now
        </motion.button>
      </div>

      {/* Top navigation */}
      <header className="absolute inset-x-0 top-0 z-50 flex h-16 items-center justify-between px-4 sm:h-[72px] sm:px-7 md:h-20 md:px-10">
        <a
          href="#top"
          aria-label="Mellow home"
          onClick={(event) => event.preventDefault()}
          className="brand relative z-10 inline-flex items-center text-[#141414]"
        >
          <span className="brand-mark">
            <BottleMark />
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <ul className="flex items-center gap-2.5 sm:gap-6 md:gap-9">
            {NAV_LINKS.map((label) => (
              <li key={label}>
                <a
                  href={`#${label.toLowerCase()}`}
                  onClick={(event) => event.preventDefault()}
                  className="nav-link group relative inline-flex py-1.5 text-[10px] font-semibold tracking-[0.005em] text-[#1a1a1a]/75 transition-colors duration-300 hover:text-[#1a1a1a] sm:text-[11.5px] md:text-xs"
                >
                  {label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="bag-btn relative z-10"
          aria-label={bagCount === 0 ? "Open bag, empty" : `Open bag, ${bagCount} item${bagCount === 1 ? "" : "s"}`}
          onClick={openBag}
        >
          <BagIcon />
          {bagCount > 0 && (
            <motion.span
              key={bagCount}
              className="bag-count"
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 520, damping: 22 }}
            >
              {bagCount}
            </motion.span>
          )}
        </button>
      </header>

      {/* Added-to-bag feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            role="status"
            className="toast"
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <span
              className="toast-dot"
              style={{ backgroundColor: flavor.ink }}
              aria-hidden="true"
            />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Paper grain */}
      <div className="grain-layer" aria-hidden="true" />
    </motion.main>
  );
}
