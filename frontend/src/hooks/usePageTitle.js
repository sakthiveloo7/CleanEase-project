import { useEffect } from 'react';

// Changes the browser tab title when a page opens
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} – CleanEase` : 'CleanEase – Book a cleaning in a minute';
  }, [title]);
}
