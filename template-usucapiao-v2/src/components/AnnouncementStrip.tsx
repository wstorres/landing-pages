import { useEffect, useState } from 'react';
import { announcementStrip, theme } from '@/config';

export default function AnnouncementStrip() {
  const items =
    announcementStrip.items && announcementStrip.items.length > 0
      ? announcementStrip.items
      : [
          {
            highlightText: announcementStrip.highlightText,
            text: announcementStrip.text,
            href: announcementStrip.href,
            openInNewTab: announcementStrip.openInNewTab,
          },
        ];

  const [activeIndex, setActiveIndex] = useState(0);
  const intervalMs = announcementStrip.intervalMs ?? 10000;

  useEffect(() => {
    if (!announcementStrip.enabled || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [items.length, intervalMs]);

  if (!announcementStrip.enabled) return null;

  const current = items[activeIndex % items.length];

  const content = (
    <span
      key={activeIndex}
      className="animate-strip-roll-up inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-center text-xs sm:text-sm leading-snug"
    >
      {current.highlightText && (
        <strong className="font-bold" style={{ color: theme.dark }}>
          {current.highlightText}
        </strong>
      )}
      <span className="font-medium group-hover:underline underline-offset-4" style={{ color: theme.dark }}>
        {current.text}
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
      className="w-full overflow-hidden border-b px-4 py-2.5 text-center"
      style={{
        backgroundColor: theme.accentSoft,
        borderColor: theme.border,
      }}
    >
      <div className="mx-auto max-w-7xl overflow-hidden">
        {current.href ? (
          <a
            href={current.href}
            target={current.openInNewTab ? '_blank' : undefined}
            rel={current.openInNewTab ? 'noopener noreferrer' : undefined}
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
