"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="ar" dir="rtl">
      <body
        style={{
          fontFamily: "IBM Plex Sans Arabic, Noto Sans Arabic, Tahoma, sans-serif",
          background: "#041416",
          color: "#F7F9F8",
          margin: 0,
          padding: "3rem 2rem",
        }}
      >
        <h1>حدث خطأ غير متوقع</h1>
        <p lang="en" dir="ltr">
          Something unexpected went wrong.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            minHeight: 48,
            borderRadius: 999,
            border: 0,
            background: "#C8A96A",
            color: "#041416",
            padding: "0.7rem 1.4rem",
            font: "inherit",
            fontWeight: 700,
          }}
        >
          المحاولة مرة أخرى
        </button>
      </body>
    </html>
  );
}
