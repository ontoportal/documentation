## URIs

An ontology and each of its classes, concepts, properties and individuals are identified by a URI. {{ page.portal }} never changes these URIs. It can help to make them:

- **resolvable**: opening the URI returns a page or a file about the resource;
- **negotiable**: the same URI returns HTML to a browser and RDF to a program, depending on the `Accept` header of the request.

Choose the approach that fits your situation:

| Your situation | Approach |
|---|---|
| Your ontology already has URIs, on a domain where you can set up redirections | [Redirect your URIs to the portal](#redirect-your-uris-to-the-portal) |
| Your ontology has no URIs yet, or you have no domain to host them | [Use a w3id.org namespace managed by the portal](#use-a-w3idorg-namespace-managed-by-the-portal) |

To test a URI, from the portal or from elsewhere, use the **URI resolvability checker** at `/check_resolvability` on the portal, for example <https://agroportal.eu/check_resolvability>.

### Redirect your URIs to the portal

For every resource, the portal has an address that is resolvable and negotiable:

- the ontology: `https://{portal}/ontologies/{ACRONYM}`
- a resource of the ontology: `https://{portal}/ontologies/{ACRONYM}/{ID}`, where `{ID}` is the last part of its URI.

This address is only a target for your redirections. Keep using the original URI in your data and when you cite the resource.

For example, `http://purl.obolibrary.org/obo/BCO_0000003` in BCO corresponds to <https://biodivportal.gfbio.org/ontologies/BCO/BCO_0000003>.

To set up the redirection:

1. Fill in **URI** and **Preferred namespace URI** in the metadata of the ontology: the portal uses them to write the rules.
2. On the **Summary** page of the ontology, click the redirection icon next to the URI. The rules are also at `https://{portal}/ontologies/{ACRONYM}/htaccess`.
3. Copy the rules for Apache or Nginx, and adapt them if other content is served on the same domain.
4. Add them to your web server, or send them to the person who manages the domain.
5. Test one of your URIs with the URI resolvability checker.

The rules only work for URIs that end with `/{ID}`. They do not work for `...#{ID}`, because the part after `#` is never sent to the server, nor for `...:{ID}`.

### Use a w3id.org namespace managed by the portal

[w3id.org](https://w3id.org/) provides permanent identifiers for the Web. Some portals manage a namespace there, which redirects to their own pages:

| Portal | Namespace |
|---|---|
| AgroPortal | [`https://w3id.org/agrisemantics/`](https://github.com/perma-id/w3id.org/tree/master/ids/agrisemantics) |
| EarthPortal | [`https://w3id.org/earthsemantics/`](https://github.com/perma-id/w3id.org/tree/master/ids/earthsemantics) |

If you use this namespace in your source file, followed by the acronym of your ontology on the portal, there is nothing else to set up:

- the ontology: `https://w3id.org/earthsemantics/{ACRONYM}`
- a resource of the ontology: `https://w3id.org/earthsemantics/{ACRONYM}/{ID}`

Before you publish these URIs, create the ontology on the portal, so that the acronym is reserved for you. If your ontology moves to another portal later, the URIs do not change: only the redirection on w3id.org has to be updated.

You can also request your own namespace on w3id.org and redirect it to the portal, with the rules of the previous section.

### Formats returned

For a **resource** of an ontology, the portal returns the statements where the resource is subject or object, as stored in that ontology:

| `Accept` header | Result |
|---|---|
| `text/html` | The page of the resource in the portal |
| `application/ld+json` or `application/json` | JSON-LD |
| `application/rdf+xml` | RDF/XML |
| `text/turtle` | Turtle |
| `application/n-triples` | N-Triples |

For the **ontology** itself:

| `Accept` header | Result |
|---|---|
| `text/html` | The Summary page |
| `application/ld+json` or `application/json` | The metadata record of the ontology, in JSON |
| `application/rdf+xml` | The whole ontology in RDF/XML |
| `text/csv` | The whole ontology as a table (compressed CSV) |
| `text/turtle` or `application/n-triples` | The source file, only if it was submitted in that format. Otherwise, error 406 |

For example:

```bash
curl -L -H "Accept: text/turtle" https://biodivportal.gfbio.org/ontologies/BCO/BCO_0000003
```

To know more: C. Jonquet, I. Bourouche and S. Bouazzouni, [Are those URIs so cool? URI Resolution and Content Negotiation in Ontology Repositories](https://hal.science/hal-05240849), 2025.
