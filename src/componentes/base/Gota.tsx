const TRAZO = 'M0 -30 C5 -17 16 -10 16 3 A16 16 0 1 1 -16 3 C-16 -10 -5 -17 0 -30 Z';

/** Silueta plana de la gota, para marcadores y respuestas de la interfaz. */
export function Gota({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-18 -32 36 53" aria-hidden="true" focusable="false">
      <path d={TRAZO} />
    </svg>
  );
}
