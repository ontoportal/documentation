Open an ontology from [Browse]({{ site.baseurl }}/user-guide/platform_overview/tools/browse/{{ page.portal }}) or from the search box: its page opens on the **Summary** tab. The screenshots show AgroPortal.

![The top of the page of an ontology: the header, the tabs and the first cards of the Summary tab]({% include figure_url.html file="details_summary_top.png" %})

### Header

- The path: **Ontologies** > the acronym. For a view, the ontology it is a view of is added to the path, and for the administrators of an ontology, so is **My ontologies**.
- The name and the acronym, with labels: the format of the ontology (OWL, SKOS, OBO...), *view* for a view, a lock for a private ontology, *retired* for a retired one, and **View license**. Point at the acronym to see the alternative names.
- The date of the last submission.
- On the right, the **{ }** button opens the ontology in the API (you need to be logged in), and **Watch** lets you follow the ontology and be notified of its updates. The number is the number of users who watch it. The administrators of an ontology also have the buttons to administrate it, to add a submission and to edit it.

Under the header are the tabs. **Summary** is this page. The others (**Classes**, **Properties**, **Instances** and the rest) are described in [Menu]({{ site.baseurl }}/user-guide/platform_overview/ontology_details/{{ page.portal }}#menu), and they appear once the ontology has been processed.

The Summary has two columns: the general information, the metrics, the FAIR score, the relations and the submissions on the left, and the identifiers and the other metadata on the right. A card only shows the properties that have a value: to fill more of them, see the [metadata schema]({{ site.baseurl }}/user-guide/metadata_schema/{{ page.portal }}).

### General information

![General information, identifiers and the other cards of the Summary tab]({% include figure_url.html file="details_summary_general.png" %})

- The **abstract** (**See more...** shows the whole text), the **description**, the date of creation and the contact.
- The **languages**, as flags, the **categories**, the **subjects** and the **keywords**. See [Categories, subjects and keywords]({{ site.baseurl }}/user-guide/platform_overview/taxonomies/{{ page.portal }}).
- A row of icons that open: the data dump, the homepage, the documentation, the code repository, the publication, the search description and the SPARQL endpoint. An icon is grayed out when the ontology has no such link, and it opens a menu when there are several.
- **Export all metadata** opens a window with the metadata of the ontology, and the percentage of the metadata properties that are filled.

![The window of the metadata export: the percentage of filled properties and four formats]({% include figure_url.html file="details_export_metadata.png" %})

The window shows the metadata as a table (**CSV**), and in **XML**, **JSON** and **N3**. The button at the top right downloads the format that is displayed.

### Metrics

![The Metrics and the FAIR score, with the visits and the views]({% include figure_url.html file="details_summary_metrics_fair.png" %})

The portal computes the metrics when a file is uploaded. The card gives the number of **classes**, **individuals** and **properties**. Click one of them to see how it changed from one submission to the next. The **{ }** button gives the metrics in the API, as JSON, with the address `{REST API URL}/ontologies/{ACRONYM}/metrics`, and the last icon opens the list of all the metrics:

![All the metrics of an ontology]({% include figure_url.html file="details_all_metrics.png" %})

- *Classes*: the number of named classes, not the anonymous ones. *Individuals* and *Properties* (or slots) are counted the same way.
- *Maximum depth*: the depth of the hierarchy. For OWL, RDFS, Protégé and UMLS RRF ontologies only the "is-a" relation makes the hierarchy. For OBO ontologies, "is-a", "has-part", "inverse" and "develops-from" do.
- *Maximum number of children* and *Average number of children*: the number of children of a class, at most and on average.
- *Classes with a single child*: a class with only one subclass often means that the hierarchy is under-specified, or that the distinction is not needed.
- *Classes with more than 25 children*: such a class may need more levels.
- *Classes with no definition*: the classes without a value for the definition property. For OBO ontologies this property is part of the format. For OWL ontologies the authors choose it in the metadata, and the default is `skos:definition`.

Some metrics only make sense for some formats: an OBO ontology has no individuals, for example. For more details, see [the ontology metrics](https://www.bioontology.org/wiki/Ontology_Metrics).

### FAIR score

The portal assesses how well an ontology follows the FAIR principles (Findable, Accessible, Interoperable, Reusable) with two tools. The buttons above the card switch between them:

- **O'FAIRe** is computed from the metadata record of the ontology in the portal. See [the O'FAIRe method](https://github.com/agroportal/fairness).
- **FOOPS!** is computed from the file of the ontology that was loaded in the portal, with the [FOOPS! tool](https://foops.linkeddata.es/). It needs a downloadable file, and it is shown only when an assessment exists.

Each one gives the **total score**, as points and as a percentage. The radar chart has one axis for each sub-principle (F1, F2, A1...), and the bars give the score of each of the four principles: obtained score, not obtained score, and not yet supported. The **{ }** button gives the result in the API.

**See details** opens the questions of the assessment. On the left, choose a principle; on the right, each question shows the credits obtained and the credits possible, with **See possible credits** and **See metadata used properties**, which tell you what to fill to improve the score.

![The questions of the O'FAIRe assessment]({% include figure_url.html file="details_fair_questions.png" %})

### Ontology relations network

This card is shown only when the ontology has relations in its metadata, for example `door:isAlignedTo`, `dct:hasPart` or `omv:useImports`.

![The relations network of an ontology, with the filter open]({% include figure_url.html file="details_relations_network.png" %})

The ontology is at the center. The green nodes are ontologies of the portal and the blue ones are other resources, and each line is named after its relation. **Filter network** gives the relations that are shown: remove the ones that you do not need with the **x**. The arrows move the graph, **+** and **-** zoom (the mouse wheel does not), the button with four arrows pointing in fits the whole graph in the card, and the other one shows it in full screen.

### Submissions

![The submissions of an ontology and the Download menu]({% include figure_url.html file="details_submissions.png" %})

The table lists the files that were submitted for the ontology, the five latest first, and **more...** shows the others. The columns are:

- **Version**, with an icon whose tooltip gives the steps that were completed. A green check means that the file was parsed, an archive icon that the submission is archived, and an information icon that the processing is not finished. The portal services only use the content of the latest parsed submission, and the previous parsed ones are archived.
- **Modified**: the date of the last change of the ontology, set by its authors.
- **Submitted**: the date of the submission.
- **Actions**: the **Download** menu gives the file in its format (SKOS, OWL, OBO, CSV, RDF/XML...), the **DIFF** with the previous version, and the **Metadata** of that submission, in the same window as **Export all metadata**. The administrators of the ontology can also edit or delete a submission here.

### Identifiers and other metadata

On the right, the first card can show an image of the ontology, which you can enlarge. Then:

- **Identifiers**: the URI of the ontology, its version IRI, the other identifiers, and its address in the portal. Each has a button to copy it. A second icon tells if the address works: a green check means that it resolves and that it gives the formats listed in the tooltip, a triangle that it resolves but cannot give another format, and a cross that it does not resolve. The link icon next to the address in the portal gives the rewrite rules to redirect your own URIs to the portal. See [URIs]({{ site.baseurl }}/user-guide/lifecycle/uris/{{ page.portal }}).
- **Dates**, **Agents** (the contact, the creators and the other people or organizations, see [Agents]({{ site.baseurl }}/user-guide/platform_overview/agents/{{ page.portal }})), **Other links**, **Projects and usage information**, **Methodology and provenance**, **Community** (with the groups of the portal) and **Content**. Open a card with its arrow. The **i** icon explains what it contains.

![The Dates and Projects cards, opened]({% include figure_url.html file="details_summary_side.png" %})

The **projects** card lists the projects that use the ontology, with a link to each one. Logged in users can create new projects. A project page has a short description and a link to the homepage of the project.

### Visits

The **Visits** card is a graph of the number of visits to the ontology in each of the last 13 months. The arrow next to the title downloads the data as a CSV file.

### Views

**Views of** lists the views of the ontology, with a description. A view is a part of a larger ontology, built for specific applications or users: it lets you extract a subset of a large resource, use only a part of it, and make it interoperable with an application. Each view has its own page. The **+** button creates a new view.
