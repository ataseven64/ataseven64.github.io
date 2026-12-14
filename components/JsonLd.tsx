// Renders schema.org structured data for search engines. Data is static,
// built from content in this repo (no user input), and "<" is escaped.
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
