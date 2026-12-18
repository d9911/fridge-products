import { useEffect, useRef } from 'react';

import { Button } from './Button';

import s from './Modal.module.scss';

import type { ReactNode } from 'react';

type Props = { open: boolean; title: string; closeLabel: string; onClose: () => void; children: ReactNode };

/** Native <dialog>: focus trap, Esc and the backdrop come from the browser. */
export function Modal({ open, title, closeLabel, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} className={s.dialog} aria-labelledby='modal-title' onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className={s.body}>
        <header className={s.head}>
          <h2 id='modal-title'>{title}</h2>
          <Button variant='ghost' icon='close' aria-label={closeLabel} onClick={onClose} />
        </header>
        {open && children}
      </div>
    </dialog>
  );
}
