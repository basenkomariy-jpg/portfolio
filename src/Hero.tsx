import { useEffect, useRef } from 'react';

const A = '/assets';

/**
 * Перший екран.
 * ПК: Figma node 30:41, макет 1440×1024. Мобільна: node 47:2, макет 390×844.
 * Обидва макети масштабуються за шириною вікна; перемикання на 767px.
 */
export function Hero() {
  const wrap = useRef<HTMLElement>(null);

  useEffect(() => {
    const fit = () => {
      const w = window.innerWidth;
      wrap.current?.style.setProperty('--s', String(w / 1440));
      wrap.current?.style.setProperty('--m', String(w / 390));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <main className="hero" ref={wrap}>
      {/* ===== ПК ===== */}
      <div className="stage desktop">
        <img className="abs notebook" src={`${A}/notebook.png`} alt="" />

        <img className="abs paper" src={`${A}/paper-title.png`} alt="" />
        <h1 className="abs title">Portfolio</h1>
        <p className="abs role">UI/UX Designer</p>

        <figure className="abs polaroid">
          <div className="polaroid-frame" />
          <img className="polaroid-photo" src={`${A}/photo.png`} alt="Mariia Basenko" />
          <figcaption>Mariia Basenko</figcaption>
        </figure>

        <a className="abs btn btn-about" href="#about">About me</a>
        <a className="abs btn btn-cv" href="#cv">My CV</a>
        <img className="abs doodle" src={`${A}/doodle.svg`} alt="" />

        <div className="abs note">
          <img src={`${A}/note.png`} alt="" />
          <p>Designing websites and interfaces for education projects, so learning feels clear and easy from the very first click</p>
        </div>

        <a className="abs tape" href="#work">
          <i className="tape-a" />
          <i className="tape-b" />
          <span>View my work</span>
        </a>

        <a className="abs btn btn-contact" href="#contact">Contact me</a>

        <button className="abs globe" aria-label="Change language" type="button">
          <img src={`${A}/globe.svg`} alt="" />
        </button>
      </div>

      {/* ===== Мобільна ===== */}
      <div className="stage mobile">
        <img className="abs notebook" src={`${A}/notebook-mobile.png`} alt="" />

        <img className="abs paper" src={`${A}/paper-mobile.png`} alt="" />
        <h1 className="abs title">Portfolio</h1>
        <p className="abs role">UI/UX Designer</p>

        <figure className="abs polaroid">
          <div className="polaroid-frame" />
          <img className="polaroid-photo" src={`${A}/photo.png`} alt="Mariia Basenko" />
          <figcaption>Mariia Basenko</figcaption>
        </figure>

        <a className="abs btn btn-about" href="#about">About me</a>
        <a className="abs btn btn-cv" href="#cv">My CV</a>

        <a className="abs tape" href="#work">
          <i className="tape-a" />
          <i className="tape-b" />
          <span>View my work</span>
        </a>

        <div className="abs note">
          <img src={`${A}/note-mobile.png`} alt="" />
          <p>Designing websites and interfaces for education projects, so learning feels clear and easy from the very first click</p>
        </div>

        <button className="abs globe" aria-label="Change language" type="button">
          <img src={`${A}/globe-mobile.svg`} alt="" />
        </button>
      </div>
    </main>
  );
}
