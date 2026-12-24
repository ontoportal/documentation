## Search box

The search box is on the homepage and in the navigation bar of the other pages. It suggests results while you type, so you can open a resource directly, without going through the Browse, Search or Agents pages.

![Typing env, then envo, then envo soil in the search box: the suggestions change at each step]({% include figure_url.html file="search_box_typing.gif" %})

The suggestions follow your text. With `env`, the box lists the ontologies whose name or acronym contains these letters. Once the text is the acronym of an ontology (`envo`), it lists only this ontology, and the content comes from it. Add a word (`envo soil`) to search inside the ontology.

### What it finds

The suggestions are grouped in up to three sections:

| Section | What it contains | Opens |
|---|---|---|
| **Ontologies** | Ontologies and views whose name or acronym contains your text, or only the ontology whose acronym is your text (up to 3) | The Summary page |
| **Content** | Classes, concepts, properties, individuals, schemes and collections, found by label or URI (up to 5) | The resource in its ontology |
| **Agents** | People and organizations, on portals where agents are enabled (up to 5) | The page of the agent |

Each content suggestion shows its label, its URI, the acronym of its ontology and its type.

The **Agents** section comes after the content, followed by the links to the full results:

![The agents section and the links below the suggestions]({% include figure_url.html file="search_box_agents.png" %})

### See all the results

Below the suggestions, links repeat your text to continue on another page:

- **Search ontology content**: all the matching classes and concepts, on the [Search page]({{ site.baseurl }}/user-guide/platform_overview/tools/search/{{ page.portal }}), with its advanced options;
- **Browse all ontologies**: the list of ontologies filtered with your text, on the [Browse page]({{ site.baseurl }}/user-guide/platform_overview/tools/browse/{{ page.portal }});
- **Browse all agents**: the list of agents, where agents are enabled.

### Tips

- To search in one ontology, start with its acronym: `ENVO soil` searches "soil" in ENVO.
- To find an ontology, type its complete acronym: the box then lists only this ontology. A few letters (`gr`, `ph`) are found inside the names and acronyms of many ontologies, and only three are listed, not sorted by relevance: type more letters, the complete acronym or the name, or use **Browse all ontologies**.
- **Browse all ontologies** opens the Browse page with your text in its filter. The filter also looks inside names and acronyms, so `go` finds `MILKOLIGO` and `BAGO` as well as the Gene Ontology: the full name (`Gene Ontology`) narrows the list.
- You can paste a full URI to find the resource it identifies.
- Use the up and down arrows to choose a suggestion, and Enter to open it. If nothing is selected, Enter opens the Search page.
- Inside an ontology, the tabs (Classes, Properties, Instances...) have their own search field, limited to that ontology.
