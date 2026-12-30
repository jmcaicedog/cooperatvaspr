import type { ReactNode } from "react";
import { normalizeExternalUrl } from "@/lib/external-url";

const SERVICE_URL_PATTERN =
  /(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+|(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,}(?:[/?#][^\s<>"']*)?)/gi;

export function LinkifiedText({ value }: { value: string }) {
  const parts: ReactNode[] = [];
  let cursor = 0;

  for (const match of value.matchAll(SERVICE_URL_PATTERN)) {
    const start = match.index ?? 0;
    const matchedUrl = match[0];
    const urlText = matchedUrl.replace(/[.,!?;:)\]}]+$/g, "");
    if (!urlText) {
      continue;
    }

    const href = normalizeExternalUrl(urlText);
    if (!href) {
      continue;
    }

    parts.push(value.slice(cursor, start));
    parts.push(
      <a
        className="break-all text-[var(--azul-compromiso)] underline"
        href={href}
        key={`${start}-${urlText}`}
        rel="noopener noreferrer"
        target="_blank"
      >
        {urlText}
      </a>,
    );
    cursor = start + urlText.length;
  }

  parts.push(value.slice(cursor));
  return <>{parts}</>;
}
