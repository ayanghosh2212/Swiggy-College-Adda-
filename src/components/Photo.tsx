import { useState } from "react";
import { Icon } from "./Icon";

/**
 * Real photograph from /public/photos, or a data URL from Snap Bite.
 * Fades in over a shimmer; an icon tile stands in if the file cannot load.
 */
export function Photo({ name, alt = "", className = "", position, eager = false }: {
  name: string; alt?: string; className?: string; position?: string; eager?: boolean;
}) {
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const src = name.startsWith("data:") ? name : `/photos/${name}.webp`;
  if (state === "failed") {
    return (
      <div role={alt ? "img" : undefined} aria-label={alt || undefined} className={`grid place-items-center bg-[#3b2730] text-[#ffd6a0] ${className}`}>
        <Icon name="utensils" size={30} />
      </div>
    );
  }
  return (
    <div className={`overflow-hidden ${state === "loading" ? "animate-shimmer bg-[linear-gradient(100deg,#f0eae0_40%,#faf6ee_50%,#f0eae0_60%)] bg-[length:200%_100%]" : ""} ${className}`}>
      <img
        ref={(img) => {
          if (img?.complete && img.naturalWidth) setState("ready");
        }}
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        onLoad={() => setState("ready")}
        onError={() => setState("failed")}
        style={{ objectPosition: position }}
        className={`size-full object-cover transition-opacity duration-300 ${state === "ready" ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
