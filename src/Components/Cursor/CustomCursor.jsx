import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR = 'a, button, select, [role="button"]';
const TEXT_INPUT_SELECTOR = 'input, textarea, [contenteditable="true"]';

/**
 * Minimal aesthetic cursor that replaces the native pointer on fine-pointer
 * devices and subtly morphs between a 4-point spark + rotated diamond frame,
 * a soft circular halo on interactive targets, and a slim caret on text inputs.
 */
export default function CustomCursor() {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia?.('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let visible = false;
    let mode = 'default'; // 'default' | 'interactive' | 'text' | 'image'
    let pressed = false;
    let rafId = 0;

    const syncModeStyles = () => {
      const outer = outerRef.current;
      const inner = innerRef.current;
      if (!outer || !inner) return;

      outer.dataset.mode = mode;
      inner.dataset.mode = mode;

      if (!visible) {
        outer.style.opacity = '0';
        inner.style.opacity = '0';
        return;
      }

      inner.style.opacity = '1';
      outer.style.opacity = mode === 'text' ? '0' : '1';
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;

      if (outerRef.current) {
        const baseScale = pressed
          ? 0.85
          : mode === 'image'
            ? 1.55
            : mode === 'interactive'
              ? 1.35
              : 1;
        const angle = mode === 'default' ? 45 : 0;
        outerRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) rotate(${angle}deg) scale(${baseScale})`;
      }

      if (innerRef.current) {
        const innerScale = pressed ? 0.8 : mode === 'interactive' ? 1.15 : 1;
        const innerAngle = mode === 'interactive' ? 45 : 0;
        innerRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%) rotate(${innerAngle}deg) scale(${innerScale})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const resolveMode = (el) => {
      if (!el?.closest) return 'default';
      if (el.closest(TEXT_INPUT_SELECTOR)) return 'text';
      if (el.closest(INTERACTIVE_SELECTOR)) return 'interactive';
      if (el.closest('img')) return 'image';
      return 'default';
    };

    const handleMouseMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;

      if (!visible) {
        current.x = e.clientX;
        current.y = e.clientY;
        visible = true;
      }

      const nextMode = resolveMode(e.target);
      if (nextMode !== mode) {
        mode = nextMode;
      }
      syncModeStyles();
    };

    const handleMouseDown = () => {
      pressed = true;
    };

    const handleMouseUp = () => {
      pressed = false;
    };

    const handleMouseLeave = () => {
      visible = false;
      syncModeStyles();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Trailing aesthetic frame: rotated rounded-diamond by default, morphs into soft circle on hover */}
      <div
        ref={outerRef}
        data-mode="default"
        className="fixed top-0 left-0 w-7 h-7 rounded-lg border border-orange-700/50 dark:border-orange-400/55 transition-[opacity,border-radius,background-color,border-color] duration-300 ease-out opacity-0 will-change-transform data-[mode=interactive]:rounded-full data-[mode=interactive]:bg-orange-700/10 dark:data-[mode=interactive]:bg-orange-400/15 data-[mode=interactive]:border-orange-700/75 dark:data-[mode=interactive]:border-orange-400/80 data-[mode=image]:rounded-full data-[mode=image]:border-orange-600/60"
      />

      {/* Primary subject cursor: 4-point spark SVG by default, morphs to slim caret on text inputs */}
      <div
        ref={innerRef}
        data-mode="default"
        className="group fixed top-0 left-0 flex items-center justify-center transition-opacity duration-200 ease-out opacity-0 will-change-transform"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 fill-orange-700 dark:fill-orange-400 drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition-all duration-200 group-data-[mode=text]:hidden group-data-[mode=interactive]:w-3 group-data-[mode=interactive]:h-3"
        >
          <path d="M12 1.5C12.7 7.1 16.9 11.3 22.5 12C16.9 12.7 12.7 16.9 12 22.5C11.3 16.9 7.1 12.7 1.5 12C7.1 11.3 11.3 7.1 12 1.5Z" />
        </svg>
        <span className="hidden group-data-[mode=text]:block w-[2px] h-5 rounded-full bg-orange-700 dark:bg-orange-400" />
      </div>
    </div>
  );
}
