export function Icon({ name, size = 20, ...props }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    ...props,
  };
  switch (name) {
    case "arrow":
      return (
        <svg {...common}>
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      );
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
        </svg>
      );
    case "globe":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <path d="M3 3v18h18" />
          <path d="M7 15l4-4 3 3 5-6" />
        </svg>
      );
    case "cart":
      return (
        <svg {...common}>
          <circle cx="9" cy="20" r="1.6" />
          <circle cx="17.5" cy="20" r="1.6" />
          <path d="M2 3h3l2.6 13h11L22 7H6" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "rocket":
      return (
        <svg {...common}>
          <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2" />
          <path d="M12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.8-.7 6.4-6 8-1.2.5-2 .8-2 .8L11 13l1 1z" />
          <path d="M9 12a22.8 22.8 0 0 1-3 1.5C3.3 15 2 15.5 2 15.5" />
          <circle cx="15" cy="9" r="1.6" />
        </svg>
      );
    case "bolt":
      return (
        <svg {...common}>
          <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
        </svg>
      );
    case "paint":
      return (
        <svg {...common}>
          <path d="M12 20a8 8 0 1 1 8-8v1a3 3 0 0 1-3 3h-2.5a2.5 2.5 0 0 0-2 4 2 2 0 0 1-2 2H12z" />
          <circle cx="7.5" cy="10.5" r="0.8" fill="currentColor" />
          <circle cx="12" cy="7.5" r="0.8" fill="currentColor" />
          <circle cx="16.5" cy="10.5" r="0.8" fill="currentColor" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <rect x="7" y="2" width="10" height="20" rx="2.5" />
          <path d="M11 18h2" />
        </svg>
      );
    case "code":
      return (
        <svg {...common}>
          <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
        </svg>
      );
    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <path d="M12 2l9 5-9 5-9-5 9-5z" />
          <path d="M3 12l9 5 9-5M3 17l9 5 9-5" />
        </svg>
      );
    case "star":
      return (
        <svg {...common}>
          <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.4l-6.1 3.2 1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
        </svg>
      );
    case "quote":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M9.6 5C6 7 3.8 10 3.8 14.2c0 3 1.8 4.8 4 4.8 2 0 3.5-1.5 3.5-3.5 0-1.9-1.3-3.3-3.2-3.3-.3 0-.7 0-1 .1.4-2 2-3.9 4.2-5L9.6 5zm10 0c-3.5 2-5.8 5-5.8 9.2 0 3 1.8 4.8 4 4.8 2 0 3.5-1.5 3.5-3.5 0-1.9-1.3-3.3-3.2-3.3-.3 0-.6 0-1 .1.5-2 2-3.9 4.2-5L19.6 5z" />
        </svg>
      );
    case "heart":
      return (
        <svg {...common}>
          <path d="M12 20.5s-7.5-4.7-9.3-9C1.2 7.9 3.4 4.5 6.8 4.5c2 0 3.7 1.1 4.7 2.7h1c1-1.6 2.7-2.7 4.7-2.7 3.4 0 5.6 3.4 4.1 7-1.8 4.3-9.3 9-9.3 9z" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="M4 12.5l5 5L20 6.5" />
        </svg>
      );
    case "mail":
      return (
        <svg {...common}>
          <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
    case "menu":
      return (
        <svg {...common}>
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      );
    case "play":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M7.5 4.5v15l13-7.5-13-7.5z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...common}>
          <path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.5L3 21z" />
          <path d="M9 8.8c.2 3 2.8 5.6 5.9 6.2l1.2-1.4-2-1-.9.7a4.6 4.6 0 0 1-2.3-2.3l.7-.9-1-2L9 8.8z" />
        </svg>
      );
    case "pin":
      return (
        <svg {...common}>
          <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case "chat":
      return (
        <svg {...common}>
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.5-4.6A8 8 0 1 1 21 12z" />
        </svg>
      );
    case "send":
      return (
        <svg {...common}>
          <path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" />
        </svg>
      );
    case "user":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    default:
      return <svg {...common} />;
  }
}