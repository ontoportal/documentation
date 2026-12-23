The Browse page lists the ontologies of the portal. Open it with **Browse** in the menu. The screenshots show AgroPortal.

![The Browse page: filter box, Formats and sort menus, switches and an ontology card]({% include figure_url.html file="browse_page.png" %})

The line above the list, for example *Showing 256 of 330 from AgroPortal (256)*, gives the number of ontologies that match your choices, then the number of ontologies and views of the portal, retired ones included.

#### The ontology cards

Each card shows:

- the name and the acronym, which open the ontology page. A lock marks a private ontology;
- the beginning of the description. **+ Show more** displays all of it;
- the FAIR score, with a bar. **FAIR details...** opens the O'FAIRe questions behind the score;
- badges with the number of classes and of instances (concepts for a SKOS vocabulary). Click one to open the matching tab of the ontology. A badge is not shown when its number is zero;
- chips: when the latest version was submitted and by whom, the year of the creation date (hover it to see the full date), the format (OWL, SKOS, OBO, UMLS or TDV5), and **Retired** or the name of the ontology of which this one is a view, when it applies.

#### Find an ontology

- **Filter box**: type a part of an acronym, of a name or of a description. The list follows what you type. The acronym matches come first, then the name, then the description. While the box contains text, the list keeps this order and the sort menu has no effect.
- **Formats**: keeps only the ontologies of one format: OBO, OWL, SKOS, UMLS or TDV5.
- **Sort menu**: the list is sorted by popularity, which counts the visits, unless you choose another entry.

  | Entry | Order |
  |---|---|
  | Popularity | most visited first |
  | Name | A to Z |
  | Classes count | most classes first |
  | Instances count | most instances first |
  | Submitted date | latest submission first |
  | Creation date | most recently created first |
  | FAIR score | highest score first |

- **Filters** on the left:

  ![The filters: switches and the Categories section with the number of ontologies for each category]({% include figure_url.html file="browse_filters.png" %})

  - **Show my ontologies only** and **Show private ontology only** appear when you are logged in. The first lists the ontologies you administer, the second the ontologies with a restricted view.
  - **Show ontology views** adds the views, which are subsets of an ontology.
  - **Show retired ontologies only** lists the retired ontologies, which are hidden otherwise.
  - **Categories**, **Groups**, **Natural languages**, **Formality levels** and **Ontology types** open a list of values, each with the number of ontologies it matches. The numbers change as you choose. The (i) icon next to Categories and Groups explains them, see [Groups and Categories]({{ site.baseurl }}/user-guide/platform_overview/taxonomies/OntoPortal). Checking a category that has subcategories checks them too.
  - **Results from external portals**, when federation is enabled, adds the ontologies of the portals you choose, see [Federated browse]({{ site.baseurl }}/user-guide/federation/federated_browse).

Several values of the same section add up: checking `AGRI` and `AG-ENG` lists the ontologies that have one or the other category. Values of different sections combine: the ontologies must match each section. The address of the page keeps the text, the format, the sort and the filters, so you can copy it to share or to come back to the same list.

#### Submit an ontology

**Submit ontology**, at the top left, opens the submission form. You need to be logged in, otherwise you are asked to log in first. See [Submit new {{ page.atoms }}]({{ site.baseurl }}/user-guide/lifecycle/submit/{{ page.portal }}).

The same list is available through the REST API, at `/ontologies`.
