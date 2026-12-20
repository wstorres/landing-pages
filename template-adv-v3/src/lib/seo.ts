import { useEffect } from 'react';
import type { LandingSeo } from '@/types/landing';

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  if (!content) return;
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    if (link) link.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function useLandingSeo(seo: LandingSeo) {
  useEffect(() => {
    document.title = seo.title;
    setMetaTag('name', 'description', seo.description);
    setMetaTag('name', 'robots', seo.noindex ? 'noindex, nofollow' : 'index, follow');

    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.description);
    if (seo.ogImage) {
      const origin = window.location.origin;
      const imageUrl = seo.ogImage.startsWith('http')
        ? seo.ogImage
        : `${origin}${seo.ogImage}`;
      setMetaTag('property', 'og:image', imageUrl);
      setMetaTag('name', 'twitter:image', imageUrl);
    }

    setMetaTag('name', 'twitter:title', seo.title);
    setMetaTag('name', 'twitter:description', seo.description);

    const canonicalUrl = seo.canonical.trim() || window.location.href.split('?')[0];
    setCanonical(canonicalUrl);
    setMetaTag('property', 'og:url', canonicalUrl);
  }, [seo]);
}
