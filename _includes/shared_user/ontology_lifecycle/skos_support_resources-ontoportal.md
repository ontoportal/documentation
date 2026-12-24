
### Labels and definitions described as resources

Some vocabularies describe a label or a definition as a resource of its own, to add information to it. {{ page.portal }} reads two such patterns.

#### SKOS-XL labels

With SKOS-XL, a label is a `skosxl:Label` with its text in `skosxl:literalForm`, and a concept points to it with `skosxl:prefLabel`, `skosxl:altLabel` or `skosxl:hiddenLabel`. For example:

```
ex:maize skosxl:prefLabel ex:maize_en .
ex:maize_en a skosxl:Label ;
    skosxl:literalForm "maize"@en .
```

AGROVOC is published this way.

{{ page.portal }} keeps these labels. They do not replace the plain labels: each concept still needs its `skos:prefLabel`, as described above. The XL labels are available in the API of the portal (you need an [API key]({{ site.baseurl }}/developer-guide/developer-information/api_key)):

- on a concept, with the attributes `prefLabelXl`, `altLabelXl` and `hiddenLabelXl`, for example `/ontologies/AGROVOC/classes/{concept}?include=prefLabelXl,altLabelXl`;
- for a whole ontology, at `/ontologies/{ACRONYM}/skos_xl_labels`. Add `include=all&lang=all` to get the text of each label (`literalForm`) in all its languages.

#### Reified definitions

<span class="label label-new">New in 3.6</span>

Some thesauri, such as the INRAE thesaurus, do not give the definition of a concept as a text. They give a node, which holds the text and information about it, such as its source:

```
ex:c_01cd9294 skos:definition ex:note_a8fb2e24 .
ex:note_a8fb2e24 rdf:value "Pratique qui se définit..."@fr ;
    dcterms:source "Dérivée de J. Boiffin..." .
```

Seen from the portal, the definition would only be a URI, with nothing to display, to search or to annotate. So, when it processes a submission, {{ page.portal }} reads the text of the node and adds it to the concept as a plain `skos:definition`, with its language tag. Nothing is removed: the node and its link stay, so the concept then has two definitions, the node and the text.

The text is taken from the first of these properties that the node has: `rdf:value`, `skosxl:literalForm`, `skos:definition`, `obo:IAO_0000115`, `dcterms:description`, `dc:description`, `rdfs:comment`, `skos:scopeNote`, `skos:note`, then `skos:prefLabel` and `rdfs:label`. If a node has the text in several languages, each one becomes a definition. Properties that only describe the definition, such as `dcterms:source`, `dcterms:created` or `dcterms:creator`, are never taken as text. If the node has none of these properties, the portal takes the only other property that holds a text, if there is exactly one. If it cannot tell, it leaves the node as it is. To be sure of the result, put the text of your definitions in `rdf:value`.

In the portal, the definition of the concept is shown as for any other. See [Classes]({{ site.baseurl }}/user-guide/platform_overview/ontology_details/classes/{{ page.portal }}#classes) for the icon that opens the node. An administrator can run the step again with `resolve_reified_definitions`, see [the administration operations]({{ site.baseurl }}/administration-guide/container/operations).
