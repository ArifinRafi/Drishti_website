"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { film } from "@/content/site";
import { Icon } from "./Icon";

const OPEN_EVENT = "drishti:film-open";

/** Opens the film in the pop-up player (used by the hero button). */
export function openFilm() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

const embedSrc = `https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;

/**
 * A still frame with a play button. Nothing loads from YouTube until it is
 * clicked, which keeps the page fast and sets no YouTube cookies before then.
 */
function FilmPlayer({ autoStart = false }: { autoStart?: boolean }) {
  const [playing, setPlaying] = useState(autoStart);
  return (
    <div className="film-player">
      {playing ? (
        <iframe
          src={embedSrc}
          title={`${film.title} (YouTube video)`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button type="button" className="film-player__facade" onClick={() => setPlaying(true)}>
          <img src={film.poster} width={1600} height={900} alt="" loading="lazy" />
          <span className="film-player__play" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" /></svg>
          </span>
          <span className="visually-hidden">Play the film: {film.title}, {film.duration}</span>
          <span className="film-player__meta label" aria-hidden="true">
            <span className="dot" />
            Watch the film · {film.duration}
          </span>
        </button>
      )}
    </div>
  );
}

export function FilmSection() {
  return (
    <section className="film section" id="film" aria-labelledby="film-title">
      <div className="wrap">
        <header className="film__head" data-reveal>
          <h2 className="display display--lg" id="film-title">
            See it <em>working.</em>
          </h2>
          <p className="lead">
            One minute of the real dashboard: fire, number plates, crowds and faces, caught as they
            happen.
          </p>
        </header>
        <div className="film__frame" data-reveal>
          <FilmPlayer />
        </div>
        <p className="film__foot label">
          <a href={film.url} target="_blank" rel="noopener noreferrer">
            Watch on YouTube
            <Icon name="arrow" />
          </a>
        </p>
      </div>
    </section>
  );
}

/** Pop-up player. Esc or the close button shuts it and stops playback. */
export function FilmDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      ref.current?.showModal();
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  return (
    <dialog
      ref={ref}
      className="film-dialog"
      aria-label={film.title}
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close(); // click on the backdrop
      }}
    >
      <div className="film-dialog__inner">
        <button type="button" className="film-dialog__close" onClick={() => ref.current?.close()} aria-label="Close the film">
          <Icon name="close" />
        </button>
        {open && <FilmPlayer autoStart />}
      </div>
    </dialog>
  );
}
