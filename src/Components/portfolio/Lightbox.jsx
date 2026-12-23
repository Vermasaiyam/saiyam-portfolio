import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import './lightbox.scss';

// Full-screen image viewer on a native modal <dialog>: Esc, focus trapping and
// focus return come from the browser. Mounted only while open.
const Lightbox = ({ slides, index, onIndex, onClose }) => {
  const ref = useRef();
  const [closing, setClosing] = useState(false);
  const many = slides.length > 1;
  const step = (by) => onIndex((index + by + slides.length) % slides.length);
  const close = () => setClosing(true); // the dialog closes once the exit animation ends
  const { src, title } = slides[index];

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  return createPortal(
    <dialog
      ref={ref}
      className={closing ? 'lightbox closing' : 'lightbox'}
      aria-label={title}
      onClose={onClose}
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      onAnimationEnd={(e) => { if (closing && e.target === e.currentTarget) e.currentTarget.close(); }}
      onKeyDown={(e) => {
        if (many && e.key === 'ArrowLeft') step(-1);
        if (many && e.key === 'ArrowRight') step(1);
      }}
    >
      <button type="button" className="lightbox-btn lightbox-close" aria-label="Close" onClick={close}>
        <FiX />
      </button>
      {many && (
        <button type="button" className="lightbox-btn lightbox-prev" aria-label="Previous image" onClick={() => step(-1)}>
          <FiChevronLeft />
        </button>
      )}
      <figure>
        <img key={src} src={src} alt={title} />
        <figcaption>{title}{many && ` (${index + 1}/${slides.length})`}</figcaption>
      </figure>
      {many && (
        <button type="button" className="lightbox-btn lightbox-next" aria-label="Next image" onClick={() => step(1)}>
          <FiChevronRight />
        </button>
      )}
    </dialog>,
    document.body,
  );
};

export default Lightbox;
