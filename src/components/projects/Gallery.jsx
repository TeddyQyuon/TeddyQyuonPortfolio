import { useRef, useState } from 'react';
import { screenshotDimensions } from './screenshotDimensions';
import Icon from '../common/Icon';

export default function Gallery({ shots }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const current = shots[index];
  const move = (step) => setIndex((i) => (i + step + shots.length) % shots.length);
  return (
    <>
      <div className="shot-grid">
        {shots.map((s, i) => (
          <figure key={s.src} className="shot">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                setIndex(i);
                dialog.current.showModal();
              }}
            >
              <img
                src={s.src}
                alt={s.alt}
                width={screenshotDimensions[s.src]?.[0]}
                height={screenshotDimensions[s.src]?.[1]}
                loading="lazy"
                decoding="async"
              />
            </button>
            {s.caption && <figcaption>{s.caption}</figcaption>}
          </figure>
        ))}
      </div>
      <dialog
        className="viewer"
        aria-label="Screenshots"
        ref={dialog}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') move(-1);
          if (e.key === 'ArrowRight') move(1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current.close();
        }}
      >
        <div className="viewer-wrap">
          <div className="viewer-menu">
            <span aria-live="polite">
              {index + 1} / {shots.length}
            </span>
            <a href={current.src} target="_blank" rel="noopener">
              Open full size
            </a>
            <button type="button" aria-label="Close screenshots" onClick={() => dialog.current.close()}>
              <Icon name="close" size={22} />
            </button>
          </div>
          <img src={current.src} alt={current.alt} loading="lazy" />
          <div className="viewer-row">
            {shots.length > 1 && (
              <button type="button" onClick={() => move(-1)}>
                Previous
              </button>
            )}
            <p aria-live="polite">{current.caption || current.alt}</p>
            {shots.length > 1 && (
              <button type="button" onClick={() => move(1)}>
                Next
              </button>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
