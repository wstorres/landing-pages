import { useEffect } from 'react';
import { initGtm } from '@/lib/tracking';

export default function TrackingScripts() {
  useEffect(() => {
    initGtm();
  }, []);

  return null;
}
