"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Menu, X } from "lucide-react";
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
  const [scrolled, setScrolled] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  useEffect(() => {
    setOpen(false);
  }, [pathname, locale]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    <div className={scrolled || open ? "header-wrap is-scrolled" : "header-wrap"} ref={rootRef}>
      <header className="header">
        <div className="wrap header-inner">
          <Link href="/" className="brand" aria-label={copy.homeLinkLabel}>
            <Logo size="header" alt="" />
            <span className="brand-word" lang="en">
              AMAN <span className="brand-x">X</span>
            </span>
          </Link>
          <nav id="site-nav" className="nav nav-desktop" aria-label={copy.navLabel}>
            {LINKS.map(([href, key]) => {
              const current = isCurrent(pathname, href);
              return (
                <Link key={href} href={href} aria-current={current ? "page" : undefined}>
                  <span>{copy.nav[key]}</span>
                  {current ? (
                    <motion.span
                      className="nav-underline"
                      layoutId="nav-underline"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>
          <div className="header-end">
            <LanguageSwitcher locale={locale} />
            <Link className="btn btn-gold header-cta" href="/support">
              <span>{copy.headerCta}</span>
              <Arrow size={16} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="site-nav-mobile"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? copy.menuClose : copy.menuOpen}</span>
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open ? (
            <motion.nav
              id="site-nav-mobile"
              ref={navRef}
              className="nav-mobile"
              aria-label={copy.navLabel}
              initial={reduce ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="wrap nav-mobile-inner">
                {LINKS.map(([href, key], index) => (
                  <motion.div
                    key={href}
                    initial={reduce ? false : { opacity: 0, x: locale === "ar" ? 18 : -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + index * 0.05, duration: 0.35 }}
                  >
                    <Link
                      href={href}
                      aria-current={isCurrent(pathname, href) ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      <span>{copy.nav[key]}</span>
                      <Arrow size={18} aria-hidden="true" />
                    </Link>
                  </motion.div>
                ))}
                <Link className="btn btn-gold nav-mobile-cta" href="/support" onClick={() => setOpen(false)}>
                  {copy.headerCta}
                </Link>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
    </div>
  );
}
