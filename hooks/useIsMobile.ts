import { useSyncExternalStore } from "react";

export const MOBILE_MEDIA = "(max-width: 767px)";

/** true por debajo de 768px (mismo corte que `max-md:` de Tailwind). */
export function useIsMobile() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(MOBILE_MEDIA);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(MOBILE_MEDIA).matches,
    () => false,
  );
}
