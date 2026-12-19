// Redes que aparecen abajo a la izquierda del inicio (tomadas del portfolio anterior).

export type RedIconName = "github" | "linkedin" | "mail" | "whatsapp" | "instagram";

export interface Red {
  label: string;
  href: string;
  icon: RedIconName;
}

export const REDES: Red[] = [
  { label: "GitHub", href: "https://github.com/FerrerThomas", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tomas-ferrer-910133353/", icon: "linkedin" },
  { label: "Email", href: "mailto:tomasferrer_web@hotmail.com", icon: "mail" },
  // Formato internacional (54 9 + característica + número) para que wa.me funcione.
  { label: "WhatsApp", href: "https://wa.me/5492355506234", icon: "whatsapp" },
  { label: "Instagram", href: "https://instagram.com/ferrer_tomas", icon: "instagram" },
];
