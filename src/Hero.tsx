import { useEffect, useRef } from 'react';

const A = '/assets';

/** Перший екран (Figma node 30:41). Макет 1440×1024, масштабується під ширину вікна. */
export function Hero() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fit = () => {
      if (wrap.current) wrap.current.style.setProperty('--s', String(window.innerWidth / 1440));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <main className="hero" ref={wrap}>
      <div className="stage">
        <img className="abs notebook" src={`${A}/notebook.png`} alt="" />

        {/* Заголовок на паперовій смужці */}
        <img className="abs paper" src={`${A}/paper-title.png`} alt="" />
        <h1 className="abs title">Portfolio</h1>
        <p className="abs role">UI/UX Designer</p>

        {/* Полароїд з фото */}
        <figure className="abs polaroid">
          <div className="polaroid-frame" />
          <img className="polaroid-photo" src={`${A}/photo.png`} alt="Mariia Basenko" />
          <figcaption>Mariia Basenko</figcaption>
        </figure>

        {/* Ліва сторінка: кнопки */}
        <a className="abs btn btn-about" href="#about">About me</a>
        <a className="abs btn btn-cv" href="#cv">My CV</a>
        <img className="abs doodle" src={`${A}/doodle.svg`} alt="" />

        {/* Права сторінка */}
        <div className="abs note">
          <img src={`${A}/note.png`} alt="" />
          <p>Designing websites and interfaces for education projects, so learning feels clear and easy from the very first click</p>
        </div>

        <a className="abs tape" href="#work">
          <img className="tape-a" src={`${A}/tape-a.png`} alt="" />
          <img className="tape-b" src={`${A}/tape-b.png`} alt="" />
          <span>View my work</span>
        </a>

        <a className="abs btn btn-contact" href="#contact">Contact me</a>

        <button className="abs globe" aria-label="Change language" type="button">
          <img src={`${A}/globe.svg`} alt="" />
        </button>
      </div>
    </main>
  );
}
