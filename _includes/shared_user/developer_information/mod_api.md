## MOD-API

The MOD-API is a standard API to describe and query the **semantic artefacts** of a catalogue: ontologies, vocabularies, thesauri and other semantic resources. It was specified by the [FAIR-IMPACT](https://github.com/FAIR-IMPACT/MOD-API) project to make the catalogues of the European Open Science Cloud (EOSC) and of other communities interoperable, so that a program written for one catalogue also works with another. It is based on the [MOD vocabulary](https://w3id.org/mod) that also underlies the [metadata schema]({{ site.baseurl }}/user-guide/metadata_schema/OntoPortal) of the portal.

Every portal offers the MOD-API next to its own REST API, at the address `/mod-api` of the REST API. It does not replace the REST API: use the REST API for the classes of an ontology, its mappings or its notes, and the MOD-API when you want the standard description of the artefacts and an answer that other catalogues give in the same way.

### Before you start

- The calls are the same as for the REST API: they need your API key (see [API Key]({{ site.baseurl }}/developer-guide/developer-information/api_key)) in the header, and without it the portal answers `401`.
- Replace `https://data.example.org` with the address of the REST API of your portal:

```bash
export API=https://data.example.org
export APIKEY=YOUR_API_KEY
```

- The answers are JSON-LD. A list is a page of a *Hydra collection*: `member` contains the items, `totalItems` their number and `view.nextPage` the address of the next page. Use `page` and `pagesize` (20 by default) to move through the list, and `display` to choose the attributes of the answer, as in the REST API. A page can hold a few items less than `pagesize`, and `totalItems` can be a little higher than the number of items you can read: follow `view.nextPage` until it is empty instead of counting.
- There is nothing at `/mod-api` itself: start from `/mod-api/artefacts`.

### What you can ask

| Concept | Meaning | Address |
|---|---|---|
| **Artefact** | An ontology, vocabulary or other semantic resource, identified by its acronym | `/mod-api/artefacts`, `/mod-api/artefacts/{acronym}` |
| **Distribution** | A version of the artefact, with its format and its files | `/mod-api/artefacts/{acronym}/distributions`, `.../distributions/latest`, `.../distributions/{number}` |
| **Record** | The catalogue record of the artefact: when it was created and modified, who curated it | `/mod-api/records`, `/mod-api/records/{acronym}`, `/mod-api/artefacts/{acronym}/record` |
| **Resource** | A term inside the artefact | `/mod-api/artefacts/{acronym}/resources`, then `.../resources/classes`, `concepts`, `schemes`, `collections`, `labels`, `individuals` or `properties`, and `.../resources/{encoded URI}` for one term |
| **Search** | Search in the content or in the metadata of the artefacts | `/mod-api/search`, `/mod-api/search/content`, `/mod-api/search/metadata` |

### Examples

```bash
# The artefacts of the portal, a page of five
curl -H "Authorization: apikey token=$APIKEY" "$API/mod-api/artefacts?pagesize=5"

# One artefact, with only some of its attributes
curl -H "Authorization: apikey token=$APIKEY" \
     "$API/mod-api/artefacts/AGROVOC?display=acronym,title,description,language"

# Its latest distribution (version), and its catalogue record
curl -H "Authorization: apikey token=$APIKEY" "$API/mod-api/artefacts/AGROVOC/distributions/latest"
curl -H "Authorization: apikey token=$APIKEY" "$API/mod-api/artefacts/AGROVOC/record"

# The concepts of a SKOS artefact (for an OWL ontology, use resources/classes)
curl -H "Authorization: apikey token=$APIKEY" "$API/mod-api/artefacts/AGROVOC/resources/concepts?pagesize=5"

# One term, by its URI (encoded)
curl -H "Authorization: apikey token=$APIKEY" \
     "$API/mod-api/artefacts/AGROVOC/resources/http%3A%2F%2Faims.fao.org%2Faos%2Fagrovoc%2Fc_7156"

# Search the terms of all the artefacts, then the descriptions of the artefacts
curl -H "Authorization: apikey token=$APIKEY" "$API/mod-api/search/content?query=soil&pagesize=5"
curl -H "Authorization: apikey token=$APIKEY" "$API/mod-api/search/metadata?query=AGROVOC"
```

The content search looks for terms and the metadata search looks in the description of the artefacts: searching `soil` in the metadata of AgroPortal finds no artefact, whereas searching `AGROVOC` finds it.

### The description of the portal itself

The address of the REST API without any path, for example `https://data.agroportal.eu/`, answers with the description of the whole portal as a `mod:SemanticArtefactCatalog`: its name, its publisher, its keywords and its federated portals. The [federation]({{ site.baseurl }}/user-guide/federation) uses it to know the other portals.

### Interactive documentation and conformance

- Each portal publishes the description of its MOD-API at `/mod-api/doc/api` (an interactive page to try the calls) and at `/openapi.json`.
- The [specification](https://github.com/FAIR-IMPACT/MOD-API) lists the validators that check that an implementation follows the standard.
