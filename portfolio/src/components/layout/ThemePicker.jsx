import { useContext, useEffect, useRef, useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';
import { themes } from '../../data/themes';
import { ThemeContext } from '../../context/ThemeContext';

const darkThemes = new Set(['nord', 'dark', 'dim', 'business', 'synthwave']);

export default function ThemePicker() {
  const { theme, setTheme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const isDark = darkThemes.has(theme);
  const modeLabel = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  // DaisyUI's dropdown is CSS-only and only opens on :focus / :focus-within.
  // On touch devices a tap on the button fires a click (hence the haptic
  // feedback) without keeping focus, so :focus-within never holds and the
  // menu stays display:none. Drive it with React state instead, so a tap,
  // click, or keyboard activation all open it, and .dropdown-open (which
  // DaisyUI honours regardless of focus) shows the menu.
  useEffect(() => {
    if (!open) return undefined;
    function onPointerDown(event) {
      if (!containerRef.current?.contains(event.target)) setOpen(false);
    }
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open ]);

  function chooseTheme(next) {
    setTheme(next);
    setOpen(false);
  }

  return (
    <div className="flex items-center gap-1">
      <label className="swap swap-rotate btn btn-ghost btn-circle btn-sm">
        <input
          type="checkbox"
          checked={isDark}
          aria-label={modeLabel}
          onChange={() => setTheme(isDark ? 'light' : 'dark')}
        />
        <FiSun className="swap-on" aria-hidden="true" />
        <FiMoon className="swap-off" aria-hidden="true" />
      </label>
      <div ref={containerRef} className={`dropdown dropdown-end ${open ? 'dropdown-open' : ''}`}>
        <button
          ref={buttonRef}
          type="button"
          className="btn btn-ghost btn-sm"
          aria-label="Choose theme"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          Theme
        </button>
        <ul className="dropdown-content z-50 mt-2 w-48 rounded-box bg-base-200 p-2 shadow-2xl" role="menu">
          {themes.map((option) => (
            <li key={option.id}>
              <label className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-base-300">
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller radio radio-sm radio-primary"
                  value={option.id}
                  checked={theme === option.id}
                  onChange={() => chooseTheme(option.id)}
                />
                <span>{option.label}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
