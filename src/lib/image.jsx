export function Image({ alt, className, fill, src, ...props }) {
  return (
    <img
      src={src}
      alt={alt}
      className={fill ? `absolute inset-0 h-full w-full ${className || ""}` : className}
      {...props}
    />
  );
}
