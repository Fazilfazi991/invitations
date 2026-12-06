"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./cover.css";

const settle = [0.23, 1, 0.32, 1] as const;
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function Sprig({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`stationery-sprig ${className}`}>
      <i className="stationery-stem" />
      <i /><i /><i /><i /><i /><i /><i />
    </span>
  );
}

export default function Cover({ onOpen }: { onOpen: () => void }) {
  const hydrated = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const reducedMotion = useReducedMotion();
  const [opening, setOpening] = useState(false);
  const finished = useRef(false);
  const completionTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(completionTimer.current), []);

  function finish() {
    if (finished.current) return;
    finished.current = true;
    window.clearTimeout(completionTimer.current);
    onOpen();
  }

  function open() {
    if (opening || finished.current) return;
    if (reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    setOpening(true);
    completionTimer.current = window.setTimeout(finish, 1550);
  }

  if (!hydrated) return null;

  return (
    <motion.section
      aria-label="Wedding invitation envelope"
      className="stationery-cover"
      initial={false}
      animate={{ opacity: opening ? 0 : 1 }}
      transition={{ duration: 0.38, delay: opening ? 1.03 : 0, ease: "easeInOut" }}
      onAnimationComplete={() => { if (opening) finish(); }}
    >
      <div className="stationery-border" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
      <Sprig className="stationery-field-sprig stationery-field-left" />
      <Sprig className="stationery-field-sprig stationery-field-right" />
      <div className="stationery-content">
        <div className="stationery-masthead">
          <p className="stationery-kicker">The Wedding of</p>
          <p className="stationery-names">Farhan <em>&amp;</em> Fathima</p>
        </div>
        <button
          className="stationery-open"
          type="button"
          aria-disabled={opening}
          onClick={open}
        >
          <span className="stationery-envelope" aria-hidden="true">
            <span className="stationery-envelope-back" />
            <motion.span
              className="stationery-card"
              initial={false}
              animate={opening ? { y: "-55%", rotate: -4 } : { y: "0%", rotate: 0 }}
              transition={{ duration: 0.68, delay: 0.33, ease: settle }}
            >
              <span className="stationery-card-kicker">Together with our families</span>
              <span className="stationery-card-names">Farhan &amp; Fathima</span>
              <span className="stationery-card-rule">✦</span>
            </motion.span>
            <span className="stationery-envelope-front">
              <span className="stationery-fold-left" />
              <span className="stationery-fold-right" />
              <span className="stationery-fold-bottom" />
              <Sprig className="stationery-envelope-sprig" />
            </span>
            <motion.span
              className="stationery-flap"
              initial={false}
              animate={opening ? { rotateX: -171, zIndex: [4, 4, 1, 1] } : { rotateX: 0, zIndex: 4 }}
              transition={{
                rotateX: { duration: 0.54, delay: 0.13, ease: [0.45, 0, 0.2, 1] },
                zIndex: { duration: 0.54, delay: 0.13, times: [0, 0.52, 0.53, 1] },
              }}
            >
              <span />
            </motion.span>
            <motion.span
              className="stationery-seal"
              initial={false}
              animate={opening ? { y: 10, rotate: -18, scale: 0.78, opacity: 0 } : { y: 0, rotate: -7, scale: 1, opacity: 1 }}
              transition={{ duration: 0.26, ease: settle }}
            >
              <span>F<small>&amp;</small>F</span>
            </motion.span>
          </span>
          <span className="stationery-prompt">
            <span aria-hidden="true" />
            Tap to Open
            <span aria-hidden="true" />
          </span>
        </button>
        <p className="stationery-date"><time dateTime="2026-12-20">20 December 2026</time></p>
      </div>
    </motion.section>
  );
}
