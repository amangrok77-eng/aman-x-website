"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="ar" dir="rtl">
      <body
        style={{
          fontFamily: "Noto Sans Arabic, Tahoma, sans-serif",
          background: "#FEFEF9",
          color: "#2A3948",
          margin: 0,
          padding: "2rem",
        }}
      >
        <h1>صار خلل غير متوقع</h1>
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
            background: "#0C6E76",
            color: "white",
            padding: "0.7rem 1.2rem",
            font: "inherit",
          }}
        >
          حاول مرة ثانية
        </button>
      </body>
    </html>
  );
}
