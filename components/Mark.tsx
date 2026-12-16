/** "K" monogram built from blocks, the same figure the 3D scene forms at the end of the page. */
const CELLS = [
  [0, 0], [0, 1], [0, 2], [0, 3], [0, 4],
  [1, 2], [2, 1], [2, 3], [3, 0], [3, 4],
];

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 50" className={className} aria-hidden="true" fill="currentColor">
      {CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x * 10 + 0.5} y={y * 10 + 0.5} width="9" height="9" rx="1" />
      ))}
    </svg>
  );
}
