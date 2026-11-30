// Données structurées schema.org. JSON.stringify n'échappe pas `</script>` :
// échapper `<` empêche une valeur de fermer la balise et d'injecter du script.
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
