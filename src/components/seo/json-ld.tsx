type JsonLdData = Record<string, unknown> | Record<string, unknown>[]

/** Structured data for search engines (lib/schema.ts), as a native script tag: it's data, not code to run. `<` is
    escaped so nothing in the data can close the script. */
export function JsonLd({ data }: { data: JsonLdData }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
