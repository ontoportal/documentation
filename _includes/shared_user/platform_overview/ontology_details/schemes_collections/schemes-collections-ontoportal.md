The **Schemes** and **Collections** tabs belong to SKOS thesauri. They list the `skos:ConceptScheme` and the `skos:Collection` of the thesaurus. They are built like the Properties tab: the list on the left, with a search box (*Search a scheme in* or *Search a collection in* and the acronym), and the selected resource on the right. When the thesaurus has none, the tab says so.

### Schemes

![The Schemes tab of a thesaurus]({% include figure_url.html file="details_schemes.png" %})

- The main scheme is the one whose URI is the **URI** of the ontology in its metadata. It comes first in the list, marked *(main)*, with the other schemes under it, and it is selected when you open the tab. Without a **URI** in the metadata, the portal shows *No main scheme defined in the URI property*, the schemes are listed without a main one, and you select one.
- **Details**: the **ID**, with the same buttons as for a class, the **preferred name** and the **type**. **Raw data** gives the other properties of the scheme.

To see the concepts of a scheme, use the filter of the [Concepts]({{ site.baseurl }}/user-guide/platform_overview/ontology_details/classes/{{ page.portal }}#classes) tab.

### Collections

![The Collections tab of a thesaurus]({% include figure_url.html file="details_collections.png" %})

- **Details**: the **ID**, the **preferred name**, the **members count** and the **type**. Click the number of members to open the collection view of the Concepts tab on this collection, with its concepts. **Raw data** gives the other properties of the collection.
