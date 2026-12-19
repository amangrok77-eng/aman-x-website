"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Logo } from "@/components/Logo";
import { dictionary, type Locale } from "@/lib/i18n";

const LINKS = [
  ["/", "home"],
  ["/services", "services"],
  ["/support", "support"],
  ["/store", "store"],
  ["/about", "about"],
  ["/contact", "contact"],
] as const;

function isCurrent(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const copy = dictionary[locale];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname, locale]);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      navRef.current?.querySelector("a")?.focus();
    });
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  return (
    <div className="header-wrap" ref={rootRef}>
      <div className="brand-bar" aria-hidden="true" />
      <header className="header">
        <div className="wrap header-inner">
          <Link href="/" className="brand" aria-label={copy.homeLinkLabel}>
            <Logo size="header" alt="" />
          </Link>
          <div className="header-end">
            <nav
              id="site-nav"
              ref={navRef}
              className={open ? "nav is-open" : "nav"}
              aria-label={copy.navLabel}
            >
              {LINKS.map(([href, key]) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={isCurrent(pathname, href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {copy.nav[key]}
                </Link>
              ))}
            </nav>
            <LanguageSwitcher locale={locale} />
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? copy.menuClose : copy.menuOpen}</span>
              <span className="burger" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
