The Recommender suggests the ontologies that best fit a text or a list of keywords. Open it with **Recommender** in the menu. The screenshots show AgroPortal.

![The Recommender page: the text, the options and the weights]({% include figure_url.html file="recommender_form.png" %})

#### Ask for a recommendation

Type or paste a text of up to 9,678 characters, or click **Insert sample text**, then **Get recommendations**. The options are:

- **Input**: *Text*, or *Keywords*, which you separate with commas;
- **Output**: *Ontologies*, to rank the ontologies one by one, or *Ontology sets*, to rank the best combinations of ontologies. With sets, **Maximum number of ontologies per set** is 2, 3 (default) or 4.

**Show advanced options** gives the **Weights configuration** and the **Ontologies configuration**. The recommender computes four scores for each ontology, then adds them with a weight for each score. The default weights are:

| Score | Weight | What it measures |
|---|---|---|
| Coverage | 0.55 | How much of the input the ontology covers. The Recommender calls the [Annotator]({{ site.baseurl }}/user-guide/platform_overview/tools/{{ page.portal }}#annotator) on the input and counts the annotations. |
| Acceptance | 0.15 | How well known and trusted the ontology is. |
| Knowledge detail | 0.15 | How detailed the ontology is for the input, from the definitions, synonyms and properties of the classes that cover it. |
| Specialization | 0.15 | How specialized the ontology is for the domain of the input. It uses the number and the type of the annotations and the position of the annotated classes in the hierarchy. |

Move the sliders to change the weights, and use **Select ontologies** to rank only some ontologies.

#### The results

![The results of the Recommender: one row per ontology with its scores]({% include figure_url.html file="recommender_results.png" %})

The table lists up to 25 ontologies, or ontology sets, with the **Final score** and the four scores as bars. It is sorted by final score, and you can click the title of a column to sort by another one. The name of an ontology opens its page.

The **annotations** button of a row selects it: the words of the text that the ontology covers are then underlined in the text, above the table. **Edit** brings back the form to change the text or the options.

The buttons under the table give the result as **JSON** (you need to be logged in), the reference to **Cite** the Recommender, and **Call Annotator with the same input**, which opens the Annotator with the same text.

For more details about the method, and to cite it, see [Martínez-Romero et al., 2017](https://jbiomedsem.biomedcentral.com/articles/10.1186/s13326-017-0128-y).
