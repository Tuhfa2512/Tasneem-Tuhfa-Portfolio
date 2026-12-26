import { useEffect, useMemo, useState } from "react";
import { navItems, site } from "../data/content.js";
import useActiveSection from "../hooks/useActiveSection.js";
import useTheme from "../hooks/useTheme.js";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "./Icons.jsx";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const ids = useMemo(() => navItems.map((item) => item.id), []);
  const active = useActiveSection(ids);

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isDark = theme === "dark";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="font-serif text-lg font-medium tracking-tight"
          onClick={() => setOpen(false)}
        >
          {site.name}
        </a>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? "true" : undefined}
                    className={`rounded-md px-2.5 py-1.5 text-sm transition-colors hover:text-accent ${
                      active === item.id
                        ? "font-medium text-accent"
                        : "text-muted"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
          >
            {isDark ? (
              <SunIcon className="h-5 w-5" />
            ) : (
              <MoonIcon className="h-5 w-5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted transition-colors hover:text-accent lg:hidden"
          >
            {open ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="border-t border-line bg-bg lg:hidden"
      >
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 px-5 py-3 sm:px-8">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === item.id ? "true" : undefined}
                className={`block rounded-md py-2.5 text-base ${
                  active === item.id ? "font-medium text-accent" : "text-ink"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
