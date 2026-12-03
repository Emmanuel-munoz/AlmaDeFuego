import { instagramProfile, inquiryGreeting, whatsappNumber, whatsappUrl } from "@/config/contact";

export function ContactLinks() {
  const chat = whatsappUrl(whatsappNumber, inquiryGreeting);
  return (
    <div className="contact-links">
      {chat && (
        <a
          href={chat}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar por WhatsApp"
          title="Conversar por WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              stroke="currentColor"
              strokeWidth="1.7"
              d="M21.4 11.7a9.3 9.3 0 0 1-13.8 8.2l-5.1 1.3 1.4-4.9A9.3 9.3 0 1 1 21.4 11.7Z"
            />
            <path
              fill="currentColor"
              d="M8.1 6.8c.2-.2.5-.3.8-.3h.5c.2 0 .3.1.4.4l1 2.1c.1.3 0 .5-.2.7l-.7.9c-.1.1-.1.3 0 .5.9 1.6 2 2.5 3.6 3.2.3.1.4.1.6-.1l1-1.2c.2-.2.4-.2.6-.1l2.1 1c.3.1.4.3.4.5 0 .7-.4 1.6-1 2-.6.4-1.4.6-2.1.4-2.5-.6-5.2-2.3-7.2-5.3-.9-1.4-1.1-3.3.2-4.7Z"
            />
          </svg>
        </a>
      )}
      <a
        href={instagramProfile}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ver Alma de Fuego en Instagram"
        title="Ver Instagram"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.1" />
          <circle cx="17.4" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </div>
  );
}
