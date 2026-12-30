import { publico } from '../../lib/publico';

/**
 * La foto de la gota, separada en capas (public/fotos/hero). Las medidas son
 * porcentajes del encuadre original 16:9. `.capa` sigue al puntero; `.entra` hace la
 * entrada y `[data-*]` lo mueve el scroll: GSAP no debe compartir elemento con CSS. La tira de la gota tiene 10 cuadros: el cuello se
 * estrecha hasta romperse.
 */
const Capa = ({ nombre, ancho, alto, prof, prioridad }: { nombre: string; ancho: number; alto: number; prof: number; prioridad?: boolean }) => (
  <div className={`capa capa--${nombre}`} data-prof={prof}><div className="entra">
    <img
      data-capa={nombre} src={publico(`/fotos/hero/${nombre}.webp`)} srcSet={`${publico(`/fotos/hero/${nombre}-m.webp`)} ${ancho / 2}w, ${publico(`/fotos/hero/${nombre}.webp`)} ${ancho}w`}
      sizes="(max-aspect-ratio: 11/10) 42svh, 38vw" width={ancho} height={alto} alt="" fetchPriority={prioridad ? 'high' : 'auto'}
    />
  </div></div>
);

export function EscenaHero() {
  return (
    <div className="escena" data-escena-hero aria-hidden="true">
      <Capa nombre="frasco" ancho={955} alto={424} prof={9} prioridad />
      <div className="capa capa--onda" data-prof={9}><i data-onda /><i data-onda /></div>
      <div className="capa capa--gota" data-prof={15}><div className="entra">
        <div data-gota><div className="gota__cuerpo" data-tira /></div>
        <div className="gota__resto" data-tira data-resto />
      </div></div>
      <Capa nombre="labio" ancho={955} alto={337} prof={9} />
      <Capa nombre="pipeta" ancho={1090} alto={1188} prof={15} prioridad />
    </div>
  );
}
