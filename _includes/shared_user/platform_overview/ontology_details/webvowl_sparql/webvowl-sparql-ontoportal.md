### WebVOWL

<span class="label label-new">New in 3.7</span>

The **WebVOWL** tab draws the ontology as a graph, with [WebVOWL](http://vowl.visualdataweb.org/webvowl.html), a tool that uses the VOWL notation. The classes are the circles and the properties are the arrows between them. The portal builds the data when it processes a submission of an ontology. The tab is there when the WebVOWL feature is on in the portal (`WEBVOWL` on the `/flipper` page, on by default) and the submission was processed for it.

![The WebVOWL tab: the graph of the ontology, and its information on the right]({% include figure_url.html file="details_webvowl.png" %})

- The graph moves by itself, and you can drag a circle, drag the background to move the view, and use the wheel to zoom. The buttons at the right of the graph zoom, center the graph in the view and open it in full screen.
- For a big ontology, WebVOWL first reduces the number of elements and says so: click **Got It**. The **Filter** menu has a slider to change the degree of this reduction.
- The bar at the bottom has **Search**, **Export**, **Filter**, **Options**, **Modes**, **Reset**, **Pause** and **About**.
- The panel at the right gives the name, the IRI, the version, the authors and the language of the ontology, and the sections **Description**, **Metadata**, **Statistics** and **Selection Details**, which describes the circle or the arrow that you click.

### SPARQL

The **SPARQL** tab opens the SPARQL editor on the data of the ontology. See the [SPARQL]({{ site.baseurl }}/user-guide/platform_overview/sparql/{{ page.portal }}) page for the editor and for the [sample queries of an ontology]({{ site.baseurl }}/user-guide/platform_overview/sparql/{{ page.portal }}#sample-queries-of-an-ontology). The tab is there when the SPARQL feature is on in the portal. For a private ontology, it asks you to make the ontology public to enable the access from the SPARQL endpoint.
