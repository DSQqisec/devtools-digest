import Script from "next/script";

export function JsonLd<T extends object>({
  type,
  data,
}: {
  type: string;
  data: T;
}) {
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": type,
    ...data,
  };

  return (
    <Script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
