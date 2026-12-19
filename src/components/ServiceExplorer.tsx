"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Headset,
  House,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { SERVICE_KEYS, serviceHref, type ServiceKey } from "@/lib/constants";
import { dictionary, type Locale } from "@/lib/i18n";

const ICONS: Record<ServiceKey, LucideIcon> = {
  home: House,
  projects: Briefcase,
  companies: Building2,
  technical_support: Headset,
  store: ShoppingBag,
};

export function ServiceExplorer({ locale, detailed = false }: { locale: Locale; detailed?: boolean }) {
  const copy = dictionary[locale];
  const [active, setActive] = useState<ServiceKey>(SERVICE_KEYS[0]);
  const reduce = useReducedMotion();
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const ActiveIcon = ICONS[active];
  const detail = copy.serviceDetails[active];
  const highlights = copy.serviceHighlights[active];
  const activeIndex = SERVICE_KEYS.indexOf(active);

  return (
    <div className={detailed ? "explorer explorer-detailed" : "explorer"}>
      <div className="explorer-tabs" role="tablist" aria-label={copy.servicesHeading} aria-orientation="vertical">
        {SERVICE_KEYS.map((key, index) => {
          const Icon = ICONS[key];
          const selected = key === active;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              id={`svc-tab-${key}`}
              aria-selected={selected}
              aria-controls="svc-panel"
              tabIndex={selected ? 0 : -1}
              className={selected ? "explorer-tab is-active" : "explorer-tab"}
              onClick={() => setActive(key)}
              onKeyDown={(event) => {
                const forward = locale === "ar" ? "ArrowDown" : "ArrowDown";
                void forward;
                if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                  event.preventDefault();
                  const dir = event.key === "ArrowDown" ? 1 : -1;
                  const next = SERVICE_KEYS[(index + dir + SERVICE_KEYS.length) % SERVICE_KEYS.length];
                  setActive(next);
                  document.getElementById(`svc-tab-${next}`)?.focus();
                }
              }}
            >
              {selected ? (
                <motion.span
                  className="explorer-tab-bg"
                  layoutId={detailed ? "svc-bg-detailed" : "svc-bg-home"}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              <span className="explorer-tab-icon">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="explorer-tab-text">
                <span className="explorer-tab-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="explorer-tab-title">{copy.serviceDetails[key].title}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="explorer-panel" role="tabpanel" id="svc-panel" aria-labelledby={`svc-tab-${active}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            className="explorer-panel-inner"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="explorer-panel-top">
              <span className="explorer-big-icon">
                <ActiveIcon size={34} aria-hidden="true" />
              </span>
              <span className="explorer-panel-index" aria-hidden="true">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
            </div>
            <h3>{detail.title}</h3>
            <p className="explorer-summary">{detailed ? detail.body : detail.summary}</p>
            {detailed ? null : <p className="explorer-body">{detail.body}</p>}
            <p className="explorer-label">{copy.deliverablesLabel}</p>
            <ul className="explorer-highlights">
              {[highlights.a, highlights.b, highlights.c].map((text) => (
                <li key={text}>
                  <span className="check" aria-hidden="true">
                    <Check size={14} />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <div className="actions">
              <Link className="btn btn-primary" href={serviceHref(active)}>
                <span>{active === "store" ? copy.openStore : copy.requestThis}</span>
                <Arrow size={18} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
