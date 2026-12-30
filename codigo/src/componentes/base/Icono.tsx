const TRAZOS = {
  flecha: 'M4 12h15M13 6l6 6-6 6',
  buscar: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM16.200 16.2 21 21',
  carrito: 'M3 4h2.500l2.200 11.200a1 1 0 0 0 1 .8h8.900a1 1 0 0 0 1-.8L20.500 8H6.300M9.500 20.200h.01M17 20.200h.01',
  menu: 'M3 7.500h18M3 16.500h18',
  cerrar: 'M5.500 5.500l13 13M18.500 5.500l-13 13',
  mas: 'M12 5v14M5 12h14',
  menos: 'M5 12h14',
  abajo: 'M6 9.500l6 6 6-6',
  listo: 'M5 12.500l4.500 4.500L19 7.5',
} as const;

export function Icono({ nombre, tamano = 24, className }: { nombre: keyof typeof TRAZOS; tamano?: number; className?: string }) {
  return (
    <svg className={className} width={tamano} height={tamano} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={nombre === 'carrito' ? 1.6 : 1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={TRAZOS[nombre]} />
    </svg>
  );
}
