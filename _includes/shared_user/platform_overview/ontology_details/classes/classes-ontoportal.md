The **Classes** tab, called **Concepts** for a SKOS thesaurus, is where you browse the content of the ontology. The screenshots show AgroPortal: AGRO, an OWL ontology, and AGROVOC, a SKOS thesaurus.

![The Classes tab: the hierarchy of classes on the left, the selected class on the right]({% include figure_url.html file="details_classes_tree.png" %})

The page has two parts. On the left, the classes, in three views that you choose with the icons at the top: the **hierarchy**, the **collection view** (SKOS only) and the **date view**. On the right, the selected class, in sub-tabs: **Details**, **Instances** (not for SKOS), **Visualization**, **Graph**, **Notes** and **Mappings**. The address of the page contains the selected class, so you can copy it to share a class. The **{ }** button at the right of the sub-tabs opens in the API what the sub-tab shows (you need to be logged in).

If the ontology has several languages, the language button at the right of the tabs changes the language of the labels and of the definitions. See [Multilingual]({{ site.baseurl }}/user-guide/platform_overview/multilingual/{{ page.portal }}).

### Find a class

- **Hierarchy**: the classes are sorted by name. Click the arrow of a class to open its children, and its name to show it on the right. A small icon after a name marks a class that comes from another ontology: its URI is not in the namespace that the ontology declares in its metadata (*preferred namespace URI* and *URI regex pattern*).
- **Show parent paths**: the button at the top right of the tree. A class can have several parents, and the tree shows only one path to the selected class. When the button is on, the tree shows all the paths, merged in one tree.
- **Roots**: if the ontology declares its root terms (the *has ontology root term* annotation, IAO:0000700), the tree starts from them and hides the classes of the upper ontologies. The choice **Preferred roots** / **All roots** under the tree gives the whole hierarchy back. For a SKOS thesaurus the tree starts from the top concepts.
- **Jump to**: type a few letters, and pick a class in the list of suggestions. The tree opens on this class.

![Jump to: the suggestions when typing the beginning of a name]({% include figure_url.html file="details_class_jump_to.png" %})

- **Date view**: the classes that have a creation date (`dc:created`) or a modification date (`dc:modified`), the most recent first, grouped by month. Scroll to load more. When the ontology gives no date, the view says so.

![The date view of AGROVOC: the concepts, grouped by month]({% include figure_url.html file="details_concepts_dates.png" %})

### Schemes and collections (SKOS)

For a thesaurus, the **Filter** button next to **Jump to** opens two lists.

![The filter of a thesaurus: the scheme and the collection selected]({% include figure_url.html file="details_concepts_filter.png" %})

- **Schemes**: the concepts of the schemes you choose appear in the tree. The scheme that has the same URI as the ontology is selected by default. When the metadata of the ontology has no **URI**, the portal does not know the main scheme and says *No main scheme defined in the URI property*: choose a scheme in the list. To avoid this, fill the **URI** of the ontology in its metadata. See the [metadata schema]({{ site.baseurl }}/user-guide/metadata_schema/{{ page.portal }}).
- **Collections**: each collection you choose gets a color, and a dot of this color marks the concepts that belong to it in the tree.

The **collection view** lists the concepts of one collection. Choose the collection in the list at the top, and the concepts appear under it.

![The collection view: the concepts of the collection Land Governance Group]({% include figure_url.html file="details_concepts_collection.png" %})

### Details

The **Details** sub-tab gives the main properties of the class:

- The **ID**, with three buttons: copy the URI of the class, copy its address in the portal, and check if the URI resolves. The check works as the one of the [Summary]({{ site.baseurl }}/user-guide/platform_overview/ontology_details/summary/{{ page.portal }}#summary): a green check, a triangle or a cross.
- The **preferred name**, the **synonyms**, the **definitions** and, for an obsolete class, **Obsolete: true**. A long definition is cut, and **See more...** shows the whole text. When the ontology describes a definition as a resource of its own (with its source or its dates), a small icon after the definition opens this resource in a window.
- For a SKOS concept, the collections it is a member of (**Member of**), its schemes (**In schemes**) and its **Type**. Click a collection or a scheme to see it.

Under **Raw data**, click to open all the properties of the class, as they are in the ontology, and the classes they point to. The four icons at the bottom export the class in JSON-LD, RDF/XML, N-Triples and Turtle.

### Instances, Visualization and Graph

- **Instances** (not for SKOS): the individuals of the class, with their number in the title of the sub-tab. The [Instances]({{ site.baseurl }}/user-guide/platform_overview/ontology_details/properties_instances/{{ page.portal }}#instances) tab of the ontology lists all of them.
- **Visualization**: the path from the class to the root, drawn by BioMixer, a tool that is embedded in the page. The buttons of its bar give a full-screen view and a screenshot, and **Take a Tour!** explains the tool.
- **Graph** <span class="label label-new">New in 3.7</span>: the class and its ancestors, as boxes linked by arrows. The arrows are the *is-a* links (orange in the screenshot), and the other relationships have their own style. The acronym on a box is the ontology the class comes from. Click a box to highlight its path to the root, double-click to open the class, drag or scroll to move the graph, and scroll with **Ctrl** (**⌘** on a Mac) to zoom. A class at the top of the hierarchy has no ancestor to draw. A large graph asks before it is drawn. The buttons at the right zoom, fit the graph to the view, open it in a full window, open the display options, copy it as an image (PNG) or as a vector (SVG), and show the key and the shortcuts.

![The graph of a class: its parents up to the top of the hierarchy]({% include figure_url.html file="details_class_graph.png" %})

The display options choose to show only the *is-a* links, to simplify them (a direct link is kept only when there is no longer path), to show the short identifier of the classes and the acronym of their ontology, and what the tooltip of a class shows: the definition, the parents, the synonyms and the examples of usage.

The **Graph** sub-tab is an option of the portal. An administrator turns it on with the feature **ENTITY_GRAPH** on the `/flipper` page of the portal, and it is off by default. AgroPortal has it on.

### Notes and Mappings

- **Notes**: the notes about the class. The number is in the title. See [Notes]({{ site.baseurl }}/user-guide/platform_overview/ontology_details/notes_mappings_widgets/{{ page.portal }}#notes).
- **Mappings**: the mappings of the class, with, for each one, the class it is mapped to (click it to open it in its ontology), the **ontology** and the **type**, which is the way the mapping was made (for example `SAME_URI`, `LOOM`, `CUI` or `REST`). The [Mappings]({{ site.baseurl }}/user-guide/platform_overview/tools/mappings/{{ page.portal }}) section of the Tools page describes these sources.

![The mappings of a class]({% include figure_url.html file="details_class_mappings.png" %})

**Create New Mapping** adds a mapping from this class. You must be logged in. The window asks:

- The type of the mapping: **Internal** (a class of an ontology of the portal), **InterPortal** (a class of another portal: choose the portal, and give the acronym of the ontology and the URI of the class) or **External** (the URI of an ontology and of a class outside the portals).
- For an internal mapping, the target class, chosen among all the ontologies of the portal, with its details shown for you to check.
- A name, the contact, the name of the source, a comment, and the relation: *Identical* (`skos:exactMatch`), *Similar* (`skos:closeMatch`), *Related* (`skos:relatedMatch`), *Broader* (`skos:broadMatch`), *Narrower* (`skos:narrowMatch`), *Translation* (`gold:translation`) or *Free translation* (`gold:freeTranslation`).

Administrators also see a column to delete the mappings that were created in the portal (source `REST`).
