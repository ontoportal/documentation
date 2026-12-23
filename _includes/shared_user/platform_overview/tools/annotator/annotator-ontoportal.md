The Annotator finds the words of a text that match classes of the ontologies, and lists these classes. Open it with **Annotator** in the menu. The screenshots show AgroPortal.

![The Annotator page: the text, the options and the advanced options]({% include figure_url.html file="annotator_form.png" %})

#### Annotate a text

Type or paste a text of up to 5,000 characters, or click **Insert sample text**, then **Get annotations**. The punctuation and the other special characters are removed from the text before it is annotated.

By default the text is compared with all the ontologies of the portal. Under **Select ontologies**, choose the ones you want, with the list or with **Ontologies advanced selection** (see [Search]({{ site.baseurl }}/user-guide/platform_overview/tools/{{ page.portal }}#search)).

The address of the page keeps the text and the options, so you can copy it to share an annotation.

#### Options

| Option | Effect |
|---|---|
| Whole word only | Ticked by default. A class matches only whole words of the text. Unticked, it also matches parts of words, for example *heat* in *Wheat*. |
| Match longest only | When several classes match the same words, keeps the longest match. For *soil water content*, it keeps this class and drops *soil*. |
| Include mappings | The JSON and RDF results also give the mappings of the matched classes. |
| Exclude numbers | Ignores the numbers of the text. |
| Exclude synonyms | Matches only the preferred names of the classes. Without it, *soil moisture* also matches the class *soil water content* through a synonym. |

**Show advanced options** adds:

| Option | Effect |
|---|---|
| Select UMLS semantic types, Select UMLS semantic groups | Keeps the classes of the UMLS semantic types or groups you choose. |
| Include ancestors up to level | Adds the parent classes of the matched classes, up to the level you choose (1 to 10, or All). A parent is listed as *Parent of: class, Level: n*. |
| Include score | Adds a **Score** column. `old` is the NCBO 2009 measure, `cvalue` the C-Value measure and `cvalueh` the C-Value measure with the hierarchy. |
| Filter by score threshold, Filter by confidence threshold | With a score, keeps the annotations above a minimum score, or above a minimum position (1 to 100) in the distribution of the scores. |
| FastContext | Adds the columns Negation, Experiencer, Temporality and Certainty, which describe the context of each match. |
| Lemmatize | Matches the words of the text in their base form. |

#### The results

![The results of the Annotator: classes, ontologies and the matching words of the text]({% include figure_url.html file="annotator_results.png" %})

*Total results* gives the number of rows, split into direct matches and parents. Each row has:

- the **Class**, which opens the class in its ontology;
- the **Ontology**, which opens the ontology;
- the **Context**: the words of the text that matched, in bold, with the words around them.

Click the title of a column to sort the table. The buttons under the table give the same annotations as **JSON** and **RDF** (you need to be logged in), the reference to **Cite** the Annotator and the **Annotator API documentation**.

To use the Annotator from a program, see the API documentation. The Recommender can start from the same text, see [Recommender]({{ site.baseurl }}/user-guide/platform_overview/tools/{{ page.portal }}#recommender).
