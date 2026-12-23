The Search page looks for a term in all the ontologies of the portal at once. Type your text in the search box and press Enter, or choose **Search ontology content** in the suggestions, see [Search box]({{ site.baseurl }}/user-guide/platform_overview/search_box/OntoPortal). The screenshots show AgroPortal.

![Results of a search for plant height: the first result with its buttons and the other results of its ontology]({% include figure_url.html file="search_page.png" %})

#### What to type

- One or several words, in lower or upper case. The search finds whole words: `whea` finds nothing, and `whea*` finds `wheat`.
- A full URI, to find the class that has it.
- The search looks in the names of the classes and in their synonyms, in every language. The **Property values** option adds the values of the other properties.

#### The results

The line above the results, for example *Match in 38 ontologies from AgroPortal (38)*, gives the number of ontologies that have a match, and the time of the search. The page shows the 150 best matching classes, grouped by ontology.

Each result has:

- a title, *name of the class - name of the ontology (ACRONYM)*, which opens the class in the ontology, then its URI and its definition when it has one;
- **Details**: a window with the identifier, the preferred name, the definitions and the raw data of the class;
- **Vizualize**: a graph of the class, which shows its path to the root by default;
- **N mappings**: a window that lists the mappings of the class, with the ontology and the type of each one (`SAME_URI`, `LOOM`...) and a **Create new mapping** button;
- **N more from this ontology**: the other matching classes of the same ontology;
- **Reuses in N ontologies**: the same class, with the same URI, found in other ontologies. It is shown under the result of the ontology that defines it. For example, AGROTERMOS reuses the class *wheat* of AGROVOC.

**API JSON**, above the results, opens the same search in the REST API. You need to be logged in.

#### Options

**Show options** opens the options. The ones you choose are ticked, and the address of the page keeps your text and your choices, so you can copy it to share a search.

![The options of the Search page]({% include figure_url.html file="search_options.png" %})

| Option | Effect |
|---|---|
| Search language | Searches only the terms in this language. |
| Ontologies | Searches only the ontologies you choose. **Ontologies advanced selection** opens a window to choose them by category, group, language, formality level or type. |
| Results from external portals | Adds the results of the portals you choose, when federation is enabled, see [Federated search]({{ site.baseurl }}/user-guide/federation/federated_search). |
| Property values | Also searches the values of the properties of the classes. |
| Obsolete classes | Adds the classes that their authors flagged as obsolete. |
| Ontology views | Adds the views of the ontologies. |
| Exact matches | Keeps only the classes whose name contains your words as you typed them. A class found only through a synonym is left out. |
| Classes with definitions | Keeps only the classes that have a definition. |

The same search is available through the REST API, at `/search`. See our [API documentation]({{ site.baseurl }}/developer-guide/developer-information/api_key).
