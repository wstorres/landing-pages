import { announcementStrip, theme } from '@/config';

export default function AnnouncementStrip() {
  if (!announcementStrip.enabled) return null;

  const content = (
    <span className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-center text-xs sm:text-sm leading-snug">
      {announcementStrip.highlightText && (
        <strong className="font-bold" style={{ color: theme.dark }}>
          {announcementStrip.highlightText}
        </strong>
      )}
      <span className="font-medium group-hover:underline underline-offset-4" style={{ color: theme.dark }}>
        {announcementStrip.text}
      </span>
      <span aria-hidden="true" style={{ color: theme.dark }}>
        →
      </span>
    </span>
  );

  return (
    <div
      role="region"
      aria-label={announcementStrip.ariaLabel || 'Aviso em destaque'}
      className="w-full border-b px-4 py-2.5 text-center"
      style={{
        backgroundColor: theme.accentSoft,
        borderColor: theme.border,
      }}
    >
      <div className="mx-auto max-w-7xl">
        {announcementStrip.href ? (
          <a
            href={announcementStrip.href}
            target={announcementStrip.openInNewTab ? '_blank' : undefined}
            rel={announcementStrip.openInNewTab ? 'noopener noreferrer' : undefined}
            className="group inline-flex items-center justify-center rounded px-2 py-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          >
            {content}
          </a>
        ) : (
          content
        )}
      </div>
    </div>
  );
}
