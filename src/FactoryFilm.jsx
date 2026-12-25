import React, { useRef } from 'react';
import './FactoryFilm.css';

const poster = '/assets/video/print-inspection.webp';
const source = '/assets/video/inside-our-factory.mp4?v=paper-motion';

export default function FactoryFilm() {
  const dialog = useRef(null);
  const player = useRef(null);

  function open() {
    const video = player.current;
    dialog.current.showModal();
    if (!video.hasAttribute('src')) video.src = source;
    // Leave native controls available if the browser requires another tap.
    video.play().catch(() => {});
  }

  function reset() {
    const video = player.current;
    video.pause();
    video.removeAttribute('src');
    video.load();
  }

  return (
    <>
      <button type="button" className="factory-film" aria-label="Play Inside our factory, 40 seconds"
        aria-haspopup="dialog" onClick={open}>
        <img src={poster} alt="" width="1812" height="868" loading="lazy" decoding="async" />
        <span className="film-footer">
          <span className="play">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.3a1.7 1.7 0 0 1 2.56-1.47l13.05 7.7a1.7 1.7 0 0 1 0 2.94l-13.05 7.7A1.7 1.7 0 0 1 5 19.7Z" /></svg>
          </span>
          Inside our factory
          <span className="runtime">0:40</span>
        </span>
      </button>
      <dialog className="factory-screen" ref={dialog} aria-label="Inside our factory" onClose={reset}
        onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        <button type="button" className="close-film" aria-label="Close video" onClick={() => dialog.current.close()}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M5 5L19 19M19 5L5 19" />
          </svg>
        </button>
        <video ref={player} controls playsInline preload="none" aria-label="Paper bag production line">
          <a href={source} target="_blank" rel="noopener noreferrer">Watch the factory video</a>
        </video>
      </dialog>
    </>
  );
}
