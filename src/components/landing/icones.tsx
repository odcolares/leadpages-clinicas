interface IconeProps {
  readonly tamanho?: number;
}

const base = (tamanho: number) => ({
  width: tamanho,
  height: tamanho,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: "false" as const,
});

export function IconeWhatsApp({ tamanho = 20 }: IconeProps) {
  return (
    <svg {...base(tamanho)}>
      <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.6-5.3A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8.7 9.1c.2 2.1 1.8 3.8 3.9 4l1.2-1.3 1.7 1c-.4 1.2-1.6 1.9-3 1.7-3.1-.4-5.4-3-5.5-6.1-.1-1.3.4-2.5 1.4-3.3l1.2 1.4-1 1.6Z" />
    </svg>
  );
}

export function IconeTelefone({ tamanho = 20 }: IconeProps) {
  return (
    <svg {...base(tamanho)}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

export function IconeMapa({ tamanho = 20 }: IconeProps) {
  return (
    <svg {...base(tamanho)}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function IconeInstagram({ tamanho = 20 }: IconeProps) {
  return (
    <svg {...base(tamanho)}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconeFacebook({ tamanho = 20 }: IconeProps) {
  return (
    <svg {...base(tamanho)}>
      <path d="M14 8h3V4.5h-3c-2.2 0-4 1.8-4 4V11H7v3.5h3V21h3.5v-6.5h3l.5-3.5h-3.5V8.8c0-.5.4-.8 1-.8Z" />
    </svg>
  );
}

export function IconeSeta({ tamanho = 18 }: IconeProps) {
  return (
    <svg {...base(tamanho)}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}
