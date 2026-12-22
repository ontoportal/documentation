## Languages

A portal deals with three different languages, and each one has its own selector:

| What | Where | What it changes |
|---|---|---|
| **Interface** | The language button of the top menu | The menus, buttons and texts of the portal |
| **Content of an ontology** | The language button on the right of the tabs of an ontology | The labels, definitions and other texts of the classes, schemes, collections, properties and instances of this ontology |
| **Search** | **Search language**, in the options of the search page | The language in which the search looks for terms |

### Language of the interface

The interface is available in English and French. Brazilian Portuguese is offered as a beta version, and other languages are announced. The first time you come, the portal uses the language of your browser if it supports it, and English otherwise. Your choice is kept in a cookie, so you do not need to choose again.

### Language of the content of an ontology

Many ontologies give the labels of their terms in several languages. The tabs **Classes** (or **Concepts**), **Schemes**, **Collections**, **Properties** and **Instances** have a language button on the right: choose a language and the tree, the preferred name, the definitions and the synonyms of the selected term are shown in this language.

![The language button of an ontology, with its list of languages]({% include figure_url.html file="multilingual_selector.png" %})

- The list contains the languages that the administrators of the ontology declared in its metadata (**Natural language**). If you administer the ontology, the button **Click here to edit available languages** in the help bubble of the language button opens this field.
- By default, the portal shows the ontology in the language of the interface. If the ontology does not declare this language, it shows the first language that the ontology declares, instead of identifiers. For example, THESAGRO is only available in Brazilian Portuguese: on a portal in English or French, its terms are shown in Portuguese.
- **All languages** (when offered) shows the labels in all the languages together.
- A term without a label in the selected language is shown with its label in another language, or with a message **No preferred name for selected language**.

![The same ontology in French: the tree and the details of the term are in French]({% include figure_url.html file="multilingual_french.png" %})

You can also open a page directly in a language by adding `lang=fr` to its address, for example `.../ontologies/AGROVOC?p=classes&lang=fr`.

### Search in a language

On the search page, **Search language** restricts the search to the terms that have a label in this language: searching `sol` in French finds *sol* (soil) and not the unrelated words of other languages. The default, **All languages**, searches the labels of all the languages. The list contains the languages of the interface and the most spoken languages in the world.

### Use the languages from the API

The same choices are available in the REST API, with the parameter `lang`:

```bash
# label of a class in French, then in all the languages
curl -H "Authorization: apikey token=$APIKEY" \
  "https://data.agroportal.eu/ontologies/AGROVOC/classes/http%3A%2F%2Faims.fao.org%2Faos%2Fagrovoc%2Fc_7156?display=prefLabel&lang=fr"
curl -H "Authorization: apikey token=$APIKEY" \
  "https://data.agroportal.eu/ontologies/AGROVOC/classes/http%3A%2F%2Faims.fao.org%2Faos%2Fagrovoc%2Fc_7156?display=prefLabel&lang=all"

# search in French only
curl -H "Authorization: apikey token=$APIKEY" \
  "https://data.agroportal.eu/search?q=sol&ontologies=AGROVOC&lang=fr"
```

`lang=all` returns an object with one label per language, and `lang=fr` a single label. To get an API key, see [Get an API key]({{ site.baseurl }}/developer-guide/developer-information/api_key).
