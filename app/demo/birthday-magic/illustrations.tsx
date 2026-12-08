import type { CSSProperties } from "react";
import styles from "./birthday.module.css";

export function ReleaseRibbon() {
  return (
    <svg viewBox="0 0 180 132" className={styles.releaseRibbon} aria-hidden="true">
      <defs>
        <linearGradient id="birthday-gift-ribbon" x1="0" x2=".85" y1=".12" y2="1">
          <stop stopColor="#ae626f" /><stop offset=".5" stopColor="#eb9da7" /><stop offset=".7" stopColor="#f7bbc0" /><stop offset="1" stopColor="#be727a" />
        </linearGradient>
      </defs>
      <path d="M93 38c-23 3-24 30-50 34-13 2-22 1-29 10l3 11c12-9 18-7 31-9 26-4 33-31 46-34Z" fill="url(#birthday-gift-ribbon)" />
      <path d="M87 37c23 4 29 22 55 26 14 2 20 8 25 15l-5 10c-8-11-14-11-26-13-27-5-32-24-50-26Z" fill="url(#birthday-gift-ribbon)" />
    </svg>
  );
}

export function GardenRibbon() {
  return (
    <svg viewBox="0 0 1000 165" preserveAspectRatio="none" className={styles.gardenRibbon} aria-hidden="true" data-birthday-silk>
      <defs>
        <linearGradient id="birthday-ribbon" x1="0" x2=".08" y1="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#b779aa" /><stop offset=".32" stopColor="#edbbd7" /><stop offset=".49" stopColor="#fff0e7" />
          <stop offset=".65" stopColor="#dc9bbc" /><stop offset="1" stopColor="#9d6797" />
        </linearGradient>
      </defs>
      <path d="M-30 129C122 43 236 22 421 67s278 70 420 6c54-24 106-48 190-55v21c-68 5-124 27-184 54C694 164 590 139 410 92 246 48 124 66-30 151Z" fill="url(#birthday-ribbon)" />
      <path d="M-30 137C122 51 236 31 416 75s276 70 427 3c55-24 110-48 185-54" fill="none" stroke="#fff5e6" strokeOpacity=".6" />
    </svg>
  );
}

export function BookFlourish() {
  return (
    <svg className={styles.bookFlourish} viewBox="0 0 430 290" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength="1" data-birthday-draw d="M215 18c28-13 132-14 161-5 13 4 17 20 38 18v208c-28-4-40 13-40 36-52-7-111-2-159 0-48-2-107-7-159 0 0-23-12-40-40-36V31c21 2 25-14 38-18 29-9 133-8 161 5Z" />
      <path pathLength="1" data-birthday-draw d="M46 75c7-28 32-4 55-26-16 7-26-5-23-15 10 1 19 4 22 14m-54 27c-2-19-15-18-18-10 3 7 10 11 18 10m338 0c-7-28-32-4-55-26 16 7 26-5 23-15-10 1-19 4-22 14m54 27c2-19 15-18 18-10-3 7-10 11-18 10" />
      <path pathLength="1" data-birthday-draw d="M54 216c10 12 44 15 57 3m265-3c-10 12-44 15-57 3" />
    </svg>
  );
}

export function Butterfly({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 67" fill="none" className={className} aria-hidden="true">
      <g className={styles.leftWing}>
        <path d="M35 34C20 33 1 21 3 9c2-14 29-6 33 14v11Z" fill="#d693aa" />
        <path d="M35 34c-8 1-23-2-26 9-4 15 16 14 24-2l2-7Z" fill="#edbfd3" />
        <path d="M11 9c4 11 15 17 22 21M15 47c6-2 11-7 15-10" stroke="#fff1dc" strokeWidth="1.2" />
      </g>
      <g className={styles.rightWing}>
        <path d="M37 34c15-1 34-13 32-25-2-14-29-6-33 14v11Z" fill="#d693aa" />
        <path d="M37 34c8 1 23-2 26 9 4 15-16 14-24-2l-2-7Z" fill="#edbfd3" />
        <path d="M61 9c-4 11-15 17-22 21m18 17c-6-2-11-7-15-10" stroke="#fff1dc" strokeWidth="1.2" />
      </g>
      <path d="M36 25v19m0-20c-2-7-5-11-9-13m9 13c2-7 5-11 9-13" stroke="#a36861" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Bow() {
  return (
    <svg viewBox="0 0 182 107" fill="none" className={styles.bow} aria-hidden="true">
      <path d="M87 35C67 67 64 83 33 101l3-28-24-3c21-11 36-19 69-42L87 35Zm8 0c20 32 23 48 54 66l-3-28 24-3c-21-11-36-19-69-42L95 35Z" fill="#cf829e" stroke="#7d3c59" strokeWidth="2" />
      <path d="M86 30C67 17 46 1 25 3 7 5 0 37 10 46c11 9 50 7 78-9l-2-7Zm10 0c19-13 40-29 61-27 18 2 25 34 15 43-11 9-50 7-78-9l2-7Z" fill="#e9a5ba" stroke="#7d3c59" strokeWidth="2" />
      <path d="M82 32c-14-1-40-7-63-21m81 21c14-1 40-7 63-21" stroke="#fce1db" strokeWidth="3" strokeLinecap="round" />
      <rect x="81" y="24" width="20" height="18" rx="7" fill="#f3c0ca" stroke="#7d3c59" strokeWidth="2" />
    </svg>
  );
}

export function Sprinkles() {
  return (
    <div className={styles.confetti} aria-hidden="true">
      {Array.from({ length: 48 }, (_, index) => (
        <i key={index} style={{
          "--x": `${(index * 137.5) % 360}deg`,
          "--drift": `${(index * 47) % 170 + 42}px`,
          "--delay": `${(index % 8) * 18}ms`,
          "--shade": ["#e58ba7", "#d7b872", "#b49ac9", "#f5c6db"][index % 4],
        } as CSSProperties} />
      ))}
    </div>
  );
}
