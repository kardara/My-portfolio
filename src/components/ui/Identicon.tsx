import React from "react";

/** A GitHub-style 5×5 mirrored avatar, drawn from the text it is given. */
const Identicon: React.FC<{ seed: string; className?: string }> = ({ seed, className = "" }) => {
  let h = 2166136261;
  for (const ch of seed.trim().toLowerCase()) h = Math.imul(h ^ ch.codePointAt(0)!, 16777619) >>> 0;
  const empty = !seed.trim();
  const color = empty ? "var(--line)" : `hsl(${h % 360} 55% 52%)`;
  const cells: React.ReactNode[] = [];
  for (let x = 0; x < 3; x++) {
    for (let y = 0; y < 5; y++) {
      // with no name yet, show an even checker as a placeholder
      const on = empty ? (x + y) % 2 === 0 : (Math.imul(h, x * 5 + y + 7) >>> 13) & 1;
      if (!on) continue;
      for (const col of x === 2 ? [2] : [x, 4 - x]) cells.push(<rect key={`${col}-${y}`} x={col} y={y} width="1.02" height="1.02" fill={color} className="transition-colors duration-300" />);
    }
  }
  return (
    <svg viewBox="-1 -1 7 7" aria-hidden="true" className={`bg-panel ${className}`}>
      {cells}
    </svg>
  );
};

export default Identicon;
