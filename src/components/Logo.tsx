type LogoProps = {
  size: "header" | "hero" | "footer";
  alt: string;
  priority?: boolean;
};

export function Logo({ size, alt, priority = false }: LogoProps) {
  return (
    <span className={`logo-frame logo-frame-${size}`}>
      {/* Approved lockup, served unchanged from /brand/aman-x-logo.jpg */}
      <img
        src="/brand/aman-x-logo.jpg"
        alt={alt}
        width={1024}
        height={1024}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </span>
  );
}
