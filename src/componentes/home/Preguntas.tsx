import { useRef, useState } from 'react';
import { TEXTOS } from '../../config/textos';
import './Preguntas.css';

/** Una respuesta a la vez: los temas son pestañas y la foto cambia con ellos. */
export function Preguntas() {
  const { titulo, lista } = TEXTOS.preguntas;
  const [activa, setActiva] = useState(0);
  const temas = useRef<HTMLDivElement>(null);
  const mover = (e: React.KeyboardEvent) => {
    const n = lista.length;
    const a = { ArrowRight: activa + 1, ArrowDown: activa + 1, ArrowLeft: activa - 1, ArrowUp: activa - 1, Home: 0, End: n - 1 }[e.key];
    if (a === undefined) return;
    e.preventDefault();
    const i = (a + n) % n;
    setActiva(i);
    temas.current?.querySelectorAll('button')[i].focus();
  };
  return (
    <section id="preguntas" className="preguntas" aria-labelledby="titulo-preguntas">
      <h2 id="titulo-preguntas" className="titulo">{titulo}</h2>
      <div ref={temas} className="temas" role="tablist" aria-labelledby="titulo-preguntas" onKeyDown={mover}>
        {lista.map((x, i) => (
          <button key={x.tema} type="button" role="tab" id={`tema-${i}`} aria-controls={`respuesta-${i}`} aria-selected={i === activa} tabIndex={i === activa ? 0 : -1} onClick={() => setActiva(i)}>{x.tema}</button>
        ))}
      </div>
      <div className="respuestas">
        <div className="respuestas__textos">
          {lista.map((x, i) => (
            <div key={x.tema} role="tabpanel" id={`respuesta-${i}`} aria-labelledby={`tema-${i}`} className="respuesta" data-activa={i === activa || undefined}>
              <h3>{x.p}</h3>
              <p>{x.r}</p>
            </div>
          ))}
        </div>
        <div className="respuestas__foto" aria-hidden="true">
          {lista.map((x, i) => <img key={x.foto} src={x.foto} width="840" height="840" alt="" loading="lazy" decoding="async" data-activa={i === activa || undefined} />)}
        </div>
      </div>
    </section>
  );
}
