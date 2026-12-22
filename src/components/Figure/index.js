import {useEffect, useRef, useState} from 'react';
import styles from './styles.module.css';

/**
 * A captioned picture that opens at full size when selected.
 * Put a normal Markdown image inside it, with a blank line before and after.
 */
export default function Figure({caption, children}) {
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);

  useEffect(() => {
    if (open) dialog.current.showModal();
  }, [open]);

  return (
    <figure className={styles.figure}>
      <div className={styles.frame}>
        <button
          type="button"
          className={styles.zoom}
          title="Open larger picture"
          onClick={() => setOpen(true)}>
          {children}
        </button>
      </div>
      <figcaption className={styles.caption}>{caption} Select the picture to enlarge it.</figcaption>
      {open && (
        <dialog
          ref={dialog}
          className={styles.dialog}
          aria-label={caption}
          onClose={() => setOpen(false)}
          onClick={(event) => event.target === dialog.current && dialog.current.close()}>
          <button type="button" className={styles.close} onClick={() => dialog.current.close()}>
            Close
          </button>
          <div className={styles.large}>{children}</div>
        </dialog>
      )}
    </figure>
  );
}
