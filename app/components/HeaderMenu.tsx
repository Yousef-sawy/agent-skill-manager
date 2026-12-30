// app/components/HeaderMenu.tsx
"use client";

import { useEffect, useRef, useState } from "react";

// A row of links on wide screens; behind a three-line button on small ones
export default function HeaderMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <nav ref={navRef} aria-label="Main">
      <button
        ref={buttonRef}
        type="button"
        className="btn btn-ghost btn-square md:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="header-menu"
        onClick={() => setOpen(!open)}
      >
        <svg
          className="size-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>
      <ul
        id="header-menu"
        onClick={(event) => {
          if ((event.target as Element).closest("a, button")) setOpen(false);
        }}
        className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col bg-base-200 border-t border-base-content/20 shadow-lg p-2 max-md:*:rounded-field max-md:*:hover:bg-base-300 max-md:[&_:is(a,button)]:flex max-md:[&_:is(a,button)]:w-full max-md:[&_:is(a,button)]:items-center max-md:[&_:is(a,button)]:gap-3 max-md:[&_:is(a,button)]:p-3 max-md:[&_:is(a,button)]:text-left max-md:[&_svg]:shrink-0 md:static md:flex md:flex-row md:items-center md:gap-4 md:border-0 md:shadow-none md:px-4 md:py-0`}
      >
        {children}
      </ul>
    </nav>
  );
}
