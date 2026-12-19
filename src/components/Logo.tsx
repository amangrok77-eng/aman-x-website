type LogoProps = {
  size: "header" | "hero" | "footer" | "about";
  alt: string;
  priority?: boolean;
};

export function Logo({ size, alt, priority = false }: LogoProps) {
  const icon = size === "header" || size === "footer";
  return (
    <span className={`logo-frame logo-frame-${size}`}>
      {/* Approved brand assets, served unchanged from /brand */}
      <img
        src={icon ? "/brand/aman-x-icon.png" : "/brand/aman-x-logo.jpg"}
        alt={alt}
        width={1024}
        height={1024}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </span>
  );
}
