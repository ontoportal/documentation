## Landscape

The Landscape page is a panorama of all the ontologies of the portal. It is built from their metadata: the more complete the metadata are, the more useful the charts are. It is public, no login is needed. Open it from **Explore** > **Landscape**. Its address is `/landscape`. The screenshots show AgroPortal.

### Groups, categories and catalogs

![Landscape: ontologies by group, by category, by catalog and by size]({% include figure_url.html file="landscape_groups.png" %})

Four bar charts count the ontologies:

- **Ontologies by group** and **Ontologies by category**. Point at a bar to read the name and the description of the group or of the category, and the number of ontologies. See [Groups, categories, subjects and keywords]({{ site.baseurl }}/user-guide/platform_overview/taxonomies/{{ page.portal }}).
- **Number of ontologies in each semantic artefact catalog**: how many ontologies of the portal are also listed in another catalog, such as BioPortal, OBO Foundry, Ontobee or AberOWL. It comes from the *included in data catalog* metadata of the ontologies.
- **Ontologies by size**: the number of classes, in ranges (fewer than 100, 1 000, 10 000 and 100 000 classes, and more).

### Property usage

![Landscape: natural languages, licenses and tools of the ontologies]({% include figure_url.html file="landscape_properties.png" %})

The pie charts give the most frequent values of some metadata:

- **Natural languages** and **Licenses**. The small values are grouped in **Other**. Point at a part of the pie to see the full URI of the value, and click it to pull the part out and keep the URI displayed, for instance to copy it. Click elsewhere on the page to hide it.
- **Most used tools to build ontologies** is a word cloud: a word is bigger when more ontologies use the tool. Point at a word to see the number of ontologies.

**More properties charts** shows four more pie charts, for the OWL ontologies: the properties that the ontologies use for the preferred label, the synonyms, the definition and the author of their objects.

### Ontology properties

![Landscape: representation language, ontology types and formality levels]({% include figure_url.html file="landscape_formats.png" %})

Three more charts: the **Representation language** (OWL, SKOS, UMLS, OBO or Crop Ontology TDv5), the type of the ontologies (**Ontologies properties**: domain ontology, vocabulary, upper-level ontology...) and their **Formality levels** (ontology, thesaurus, glossary...).

### Contributors

**Most active people** and **Most active organizations** are two word clouds. The people are those mentioned as contact, creator, contributor or curator in the metadata of the ontologies. The organizations are those mentioned as funder, endorser or publisher. A name is bigger when it is mentioned more. Point at it to see the numbers: for a person, the number of ontologies where they are contact, contributor, creator or curator; for an organization, the number of ontologies that it published, funded or endorsed.

### Activity on the portal

Two other word clouds show who and what is active on the portal. **Most active user accounts** are the accounts that published notes, reviews and projects, and **Most active ontologies** are the ontologies with the most notes, reviews and projects. Point at a word to see the numbers. See [Notes]({{ site.baseurl }}/user-guide/platform_overview/ontology_details/notes_mappings_widgets/{{ page.portal }}#notes) for the notes.

### Ontology relations network

![Landscape: the network of the relations between ontologies]({% include figure_url.html file="landscape_network.png" %})

The network shows the relations between ontologies, as they are written in their metadata. A green box is an ontology stored in the portal, and a blue box is an external resource. An arrow carries the name of the relation, for instance `omv:useImports`, `door:isAlignedTo` or `dct:hasPart`.

All the relations are drawn at first. Uncheck the ones you do not need in the list at the left, then click **Filter network** to draw the graph again. You can drag the boxes, drag the background and zoom with the wheel.

### Ontology FAIRness Evaluator (O'FAIRe)

![Landscape: the O'FAIRe scores of the ontologies]({% include figure_url.html file="landscape_fair.png" %})

This block shows the FAIR scores of the ontologies, computed by the O'FAIRe method from the metadata of each ontology (see the [FAIR score]({{ site.baseurl }}/user-guide/platform_overview/ontology_details/summary/{{ page.portal }}#fair-score) section of the details page). It is shown when the FAIRness service of the portal is on.

- The badges at the top give the **Average**, **Min**, **Max** and **Median** scores, as points and as a percentage.
- By default the scores are those of all the ontologies. Type the name of an ontology in the box to choose one or several, or use **Ontologies advanced selection** to choose them by category, group, format, language, formality level or type. **Clear selection** goes back to all the ontologies. The **i** icon recalls the method, and the **{ }** button gives the result in the API.
- The chart has one bar for each principle (F1, F2, F3...). Point at a bar to read, on the right, the name of the principle, the obtained score, the score not obtained and the score not yet supported, then the questions of the principle, with the number and the percentage of ontologies that answered each of them successfully.

The scores of one ontology, with the questions and what to fill to improve them, are on the Summary tab of its details page.

### Average metrics

The last table gives the average of the metrics of the ontologies: number of classes, individuals and properties, maximum depth, maximum and average number of children, classes with one child, classes with more than 25 children, classes with no definition, and number of axioms. See the [Metrics]({{ site.baseurl }}/user-guide/platform_overview/ontology_details/summary/{{ page.portal }}#metrics) of the details page for what each one means.
