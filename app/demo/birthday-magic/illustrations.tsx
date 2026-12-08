import type { CSSProperties } from "react";
import styles from "./birthday.module.css";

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
