import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";
import { FALLBACK_IMG } from "@/lib/data";

/** Image with a soft loading shimmer and a fallback when a URL breaks. */
export function Img({ src, alt, className = "", eager, ...rest }: ImgHTMLAttributes<HTMLImageElement> & { eager?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => { if (ref.current?.complete) setLoaded(true); }, []);
  return (
    <img
      {...rest}
      ref={ref}
      src={failed ? FALLBACK_IMG : src}
      alt={alt ?? ""}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => { if (!failed) setFailed(true); }}
      className={`${className} bg-secondary transition-[opacity,transform] duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
    />
  );
}
