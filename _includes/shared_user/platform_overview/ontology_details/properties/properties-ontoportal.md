The **Properties** tab lists the properties of the ontology: the object properties, the datatype properties and the annotation properties. It works like the [Classes]({{ site.baseurl }}/user-guide/platform_overview/ontology_details/classes/{{ page.portal }}#classes) tab, with one view only. When the ontology has no property, the tab says so.

![The Properties tab: the list of properties on the left, the selected property on the right]({% include figure_url.html file="details_properties.png" %})

- **List**: the properties are sorted by name. When a property has sub-properties, click its arrow to open them. The box at the top (*Search a property in* and the acronym) searches in the properties of this ontology: the list then shows the results, with their number, and you click one to see it.
- **Details**: the **ID**, with the same buttons as for a class, the **type** (`owl:ObjectProperty`, `owl:DatatypeProperty` or `owl:AnnotationProperty`), the **preferred name** and the **definitions**. The **Domain** and the **Range** appear when the ontology gives them, as links to the classes.
- **Raw data**: all the properties of the resource, as they are in the ontology, with the four export icons (JSON-LD, RDF/XML, N-Triples and Turtle).

Drag the border between the list and the details to change their width. The **{ }** button opens the property in the API (you need to be logged in).
