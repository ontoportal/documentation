## SPARQL editor

[SPARQL](https://www.w3.org/TR/sparql11-query/) is the query language for RDF data. The SPARQL editor of the portal lets you ask questions that the search and browse pages cannot answer, such as "which ontologies have more than ten versions" or "which concepts have a definition in English". It runs the query on the data of the portal and shows the results as a table, which you can download.

Each portal can turn the SPARQL editor on or off, and its administrators must set up a SPARQL endpoint for it. When it is off, the pages below do not exist on the portal.

### Two editors

| Editor | Where | What it queries |
|---|---|---|
| **Global** | **Explore > SPARQL Editor** in the top menu, or `/sparql` | The whole portal: the catalogue of ontologies, projects, agents, and the content of the ontologies |
| **One ontology** | The **SPARQL** tab on the page of an ontology | Only the content of the latest version of this ontology |

In the editor of an ontology, the query runs on the content of this ontology only. When its administrators have not set sample queries, the editor offers a single generic query that lists ten triples. For a private ontology, the tab shows a warning: make the ontology public to query it with SPARQL.

![The global SPARQL editor, with the results of a sample query]({% include figure_url.html file="sparql_global.png" %})

### Run a query

1. Open an editor. It starts with **sample queries**, one in each tab: open a tab and read the comment at the top of the query, which says what it does.
2. Change the query, or write your own in a new tab with the **+** button.
3. Click the run button. The results appear below, as a **Table**, with the number of results and the time of the query. The **Response** tab shows the raw answer.
4. Filter or sort the table, or download the results with the button above it.

Your queries are not saved on the portal: copy them if you want to keep them.

![The SPARQL tab of an ontology]({% include figure_url.html file="sparql_ontology.png" %})

### Examples

The catalogue of the portal describes each ontology and each version with the `meta:` vocabulary. This query lists the ontologies with the most versions:

```sparql
PREFIX omv: <http://omv.ontoware.org/2005/05/ontology#>
PREFIX meta: <http://data.bioontology.org/metadata/>

SELECT ?acronym ?name (COUNT(DISTINCT ?submission) AS ?versions)
WHERE {
  ?submission a meta:OntologySubmission ;
              meta:ontology ?ontology .
  ?ontology omv:acronym ?acronym ;
            omv:name ?name .
}
GROUP BY ?acronym ?name
ORDER BY DESC(?versions)
LIMIT 10
```

In the editor of an ontology, query the classes with their labels:

```sparql
PREFIX owl: <http://www.w3.org/2002/07/owl#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT ?class ?label
WHERE {
  ?class a owl:Class ;
         rdfs:label ?label .
}
LIMIT 10
```

For an ontology in SKOS, replace `owl:Class` with `skos:Concept` and `rdfs:label` with `skos:prefLabel`, and add `PREFIX skos: <http://www.w3.org/2004/02/skos/core#>`.

Always end an exploratory query with `LIMIT`, so that the answer stays small.

### Use the endpoint from a program

The editor sends your queries to the SPARQL endpoint of the portal. A program can do the same with the standard SPARQL protocol. Replace the address with the endpoint of your portal, which is the one used by the editor:

```bash
curl -G https://sparql.example.org/sparql \
     -H "Accept: application/sparql-results+json" \
     --data-urlencode "query=SELECT ?s WHERE { ?s a <http://www.w3.org/2002/07/owl#Ontology> } LIMIT 5"
```

To query one ontology, add its graph with `--data-urlencode "default-graph-uri=http://data.bioontology.org/ontologies/ACRONYM/submissions/NUMBER"`. The editor also sends your API key with each query, in the parameter `apikey`.

### Sample queries of an ontology

The sample queries of an ontology are chosen by its administrators. They are the tabs that the editor shows first on the SPARQL tab of the ontology, and a good way to show how to use its content. To change them, open **Edit ontology information**, find **Sample Queries**, then **Edit sample queries**: edit the tabs, then **Save**. The administrators of the portal set the sample queries of the global editor in the **Site description** section of the administration console.

### Turn the editor on or off (portal administrators)

The editor appears when two conditions are met:

1. The **SPARQL** feature is on. Open `/flipper` on your portal while logged in as an administrator, select **SPARQL** and enable it. The feature is on by default on a new installation, unless an administrator turned it off.
2. The portal knows its SPARQL endpoint: the environment variable `SPARQL_ENDPOINT_URL` of the web interface contains the address of the endpoint, for example `https://sparql.example.org/sparql`.

When both are met, the **SPARQL Editor** entry appears in the **Explore** menu, the **SPARQL** tab appears on the ontologies, and a **SPARQL** section appears in the administration console.
