"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ClipboardCheck, Send, UserCheck, Wrench } from "lucide-react";
import { STEP_KEYS } from "@/lib/constants";
import { dictionary, type Locale } from "@/lib/i18n";

const ICONS = { send: Send, match: UserCheck, visit: Wrench, follow: ClipboardCheck } as const;

export function ProcessSteps({ locale }: { locale: Locale }) {
  const copy = dictionary[locale];
  const reduce = useReducedMotion();
  return (
    <div className="process">
      <div className="process-line" aria-hidden="true">
        <motion.span
          className="process-line-fill"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <ol className="process-list">
        {STEP_KEYS.map((key, index) => {
          const Icon = ICONS[key];
          return (
            <motion.li
              className="process-step"
              key={key}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.2 + index * 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="process-node">
                <Icon size={24} aria-hidden="true" />
                <span className="process-num">{index + 1}</span>
              </span>
              <h3>{copy.steps[key].title}</h3>
              <p>{copy.steps[key].body}</p>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
