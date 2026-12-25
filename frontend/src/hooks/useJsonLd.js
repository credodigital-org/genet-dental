import { useEffect } from "react";

/**
 * Adds one JSON-LD <script> to the page <head> while the component is
 * mounted, and removes it afterwards, so it never leaks onto other pages.
 */
export default function useJsonLd(data) {
  useEffect(() => {
    if (!data) return undefined;

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(data);
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
    };
  }, [data]);
}
