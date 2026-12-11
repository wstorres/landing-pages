// Scripts de rastreamento (Meta Pixel e Google Tag).
// Só entram na página quando os IDs em src/config.ts estiverem preenchidos.
import { useEffect } from 'react';
import { META_PIXEL_ID, GOOGLE_TAG_ID } from '@/config';

export default function TrackingScripts() {
  useEffect(() => {
    // Meta Pixel
    if (META_PIXEL_ID) {
      const script = document.createElement('script');
      script.async = true;
      script.innerHTML = `
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window,document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${META_PIXEL_ID}');
        fbq('track', 'PageView');
      `;
      document.head.appendChild(script);
    }

    // Google Tag (GA4 / Google Ads)
    if (GOOGLE_TAG_ID) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`;
      document.head.appendChild(script);

      const inline = document.createElement('script');
      inline.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${GOOGLE_TAG_ID}');
      `;
      document.head.appendChild(inline);
    }
  }, []);

  return null;
}
