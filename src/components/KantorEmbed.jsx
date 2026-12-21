import React, { useEffect, useState } from 'react';
import { KANTOR_RAKHA_URL } from '../data/profile';

// The live game is interactive (drag, zoom), which would trap page scrolling.
// So it starts as a "tap to play" preview; tapping hands control to the game.
// The hosting adds "X-Frame-Options: DENY", which blocks a normal <iframe src>.
// Loading the page HTML ourselves and passing it as srcdoc avoids that:
// srcdoc has no response headers, and <base> points its files at /kantor-rakha/.
const useKantorDoc = () => {
  const [doc, setDoc] = useState(null);
  useEffect(() => {
    let alive = true;
    fetch(KANTOR_RAKHA_URL)
      .then((r) => r.text())
      .then((html) => {
        const base = new URL('./', new URL(KANTOR_RAKHA_URL, window.location.href)).href;
        if (alive) setDoc(html.replace(/<head([^>]*)>/i, `<head$1><base href="${base}">`));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return doc;
};

const KantorEmbed = () => {
  const [playing, setPlaying] = useState(false);
  const doc = useKantorDoc();

  return (
    <div>
      <div className="mb-3 flex items-center justify-between font-mono text-xs text-paper/50">
        <span className="flex items-center gap-2">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Live, running right here
        </span>
        <a href={KANTOR_RAKHA_URL} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
          Full screen ↗
        </a>
      </div>

      <div className="relative aspect-[3/4] w-full overflow-hidden border border-paper/15 bg-[#9fd0ff] sm:aspect-[16/10]">
        {doc && (
          <iframe
            srcDoc={doc}
            title="Kantor Rakha, live"
            loading="lazy"
            className={`h-full w-full ${playing ? '' : 'pointer-events-none'}`}
            tabIndex={playing ? 0 : -1}
          />
        )}

        {!playing && (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex items-end justify-center bg-gradient-to-t from-ink/70 via-ink/0 to-ink/0 p-6 sm:items-center sm:bg-ink/0 sm:bg-none sm:hover:bg-ink/25"
            aria-label="Play Kantor Rakha here"
          >
            <span className="inline-flex items-center gap-2 bg-paper px-5 py-3 text-sm font-medium text-ink shadow-xl transition-transform group-hover:scale-105">
              ▶ Tap to play
            </span>
          </button>
        )}

        {playing && (
          <button
            type="button"
            onClick={() => setPlaying(false)}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-ink/85 px-4 py-2 font-mono text-xs text-paper backdrop-blur sm:hidden"
          >
            Done, back to scrolling
          </button>
        )}
      </div>
    </div>
  );
};

export default KantorEmbed;
