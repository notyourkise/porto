import { siDocker, siGo, siLaravel, siLinux, siNginx, siPostgresql } from "simple-icons";

/** Logo teknologi yang melayang di latar hero. */
export function FloatingIcons() {
  const icons = [siGo, siLaravel, siDocker, siLinux, siNginx, siPostgresql];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-[1] hidden md:block">
      {icons.map((icon, i) => (
        <svg key={icon.slug} viewBox="0 0 24 24" className={`floating-icon floating-icon-${i}`} fill="currentColor">
          <path d={icon.path} />
        </svg>
      ))}
    </div>
  );
}
