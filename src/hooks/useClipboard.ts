import { useCallback, useEffect, useRef, useState } from 'react';

export function useClipboard(timeoutMs = 2200) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copy = useCallback(
    async (text: string, key: string): Promise<boolean> => {
      let ok = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          ok = true;
        }
      } catch {
        ok = false;
      }

      if (!ok) {
        let area: HTMLTextAreaElement | null = null;
        try {
          area = document.createElement('textarea');
          area.value = text;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.left = '-9999px';
          document.body.appendChild(area);
          area.select();
          ok = document.execCommand('copy');
        } catch {
          ok = false;
        } finally {
          if (area && area.parentNode) {
            area.parentNode.removeChild(area);
          }
        }
      }

      if (ok) {
        setCopiedKey(key);
        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
        }
        timerRef.current = window.setTimeout(() => {
          setCopiedKey(null);
        }, timeoutMs);
      }

      return ok;
    },
    [timeoutMs],
  );

  return { copiedKey, copy };
}
