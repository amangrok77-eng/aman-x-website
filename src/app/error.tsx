"use client";

import { useEffect, useState } from "react";
import { dictionary } from "@/lib/i18n";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const [english, setEnglish] = useState(false);

  useEffect(() => {
    setEnglish(document.documentElement.lang === "en");
  }, []);

  const copy = dictionary[english ? "en" : "ar"];

  return (
    <main id="main" className="page" tabIndex={-1}>
      <div className="wrap error-page">
        <h1>{copy.errorTitle}</h1>
        <p className="lede">{copy.errorBody}</p>
        <div>
          <button type="button" className="btn btn-primary" onClick={() => reset()}>
            {copy.errorRetry}
          </button>
        </div>
      </div>
    </main>
  );
}
