/* Puts one or more schema.org objects on the page. `<` is escaped so no text can close the script tag early. */
export function JsonLd({ data }: { data: object[] }) {
  return data.map((item, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }} />
  ));
}
