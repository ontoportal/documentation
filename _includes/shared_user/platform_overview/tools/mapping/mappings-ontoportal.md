A mapping links two classes of different ontologies that describe the same thing, or things that are close. The Mappings page shows how many mappings the ontologies of the portal have with each other, and lets you read them. Open it with **Mappings** in the menu. The screenshots show AgroPortal.

![The Mappings page: the Bubbles view, with one ontology selected]({% include figure_url.html file="mappings_bubbles.png" %})

The page has three tabs: **Bubbles view**, **Table view** and **Upload mappings**.

#### Bubbles view

Each bubble is an ontology. Its size is the total number of its mappings with all the other ontologies, and the biggest bubbles show their acronym and this number. Point at a bubble to see its acronym and number, and use the **+** and **-** buttons under the bubbles to zoom. Point at the **i** icon under them for the legend.

- Click a bubble to select it: it turns yellow. The color of the other bubbles then shows how many mappings they have with the selected one: the darker, the more. The almost white bubbles have none, and clicking them does nothing. Click the selected bubble again to deselect it.
- Click a second bubble to open the list of the mappings between the two ontologies.
- **Filter ontologies in the bubble view** keeps only the ontologies you choose, with the list or with **Ontologies advanced selection**, then **Filter bubbles**.

![The list of the mappings between two ontologies]({% include figure_url.html file="mappings_list.png" %})

The list has one row per mapping, with the class of each ontology and its **Source** (see the sources below). It shows 50 mappings per page, and the page numbers are above the table. The name of a class opens the class in its ontology, in a new tab. The round **{ }** button opens the same list in the API.

#### Table view

![The Table view: the ontologies that have mappings with the selected one]({% include figure_url.html file="mappings_table.png" %})

Choose an ontology under **Ontology**. The list gives each ontology with its number of mappings, and also **External Mappings**, toward resources that are not in the portal, and **Interportal Mappings**, toward other OntoPortal portals. The ontology that you selected in the Bubbles view is already chosen here.

The table below gives the other ontologies and the number of mappings they have with the chosen one. Type in the box to filter the ontologies by name, and click the title of a column to sort. The name of an ontology opens the same list of mappings as in the Bubbles view.

#### Upload mappings

![The Upload mappings tab: the example of a valid file and the box to drop a file]({% include figure_url.html file="mappings_upload.png" %})

To add many mappings at once, log in, then drop a JSON file in the box, or browse your device to choose it, and click **Save**. **See an example of a valid file** shows the format: a list of mappings, each with the URIs of the two classes (`classes`), their relation (`relation`), the ontologies they belong to (`subject_source_id`, `object_source_id`) and a description (`name`, `comment`, `source`, `source_name`, `source_contact_info`, `date`). Once the file is processed, the page lists the mappings that were created, and the errors if there are any.

To map two classes one by one, use the **Mappings** tab of a class, see the [Details page]({{ site.baseurl }}/user-guide/platform_overview/ontology_details/{{ page.portal }}).

To read or add mappings from a program, see the Mappings section of the API documentation of the portal.
