import { useEffect, useState, useCallback } from 'react';

const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'KeyB', 'KeyA'
];

export function useEasterEgg() {
  const [activated, setActivated] = useState(false);
  const [show, setShow] = useState(false);

  const handleActivation = useCallback(() => {
    setActivated(true);
    setShow(true);
    setTimeout(() => setShow(false), 3000);
  }, []);

  useEffect(() => {
    let position = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.code;
      if (key === KONAMI_CODE[position]) {
        position++;
        if (position === KONAMI_CODE.length) {
          handleActivation();
          position = 0;
        }
      } else {
        position = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleActivation]);

  return { activated, show };
}
