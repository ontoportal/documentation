## Groups, categories, subjects and keywords

A portal describes the theme and the origin of its ontologies in four ways:

| | What it says | Who defines the list | Set on |
|---|---|---|---|
| **Groups** | Where the ontology comes from: a project, a consortium or an organisation | The administrators of the portal | The ontology |
| **Categories** | The broad topics of the ontology, in a tree of categories and sub-categories | The administrators of the portal | The ontology |
| **Subjects** | The precise topics, taken from a reference thesaurus | The administrators of the portal choose the thesaurus | Each version of the ontology |
| **Keywords** | Free words that describe the ontology | Nobody: the authors type them | Each version of the ontology |

On AgroPortal, for example, the categories follow the UNESCO Thesaurus and the subjects are concepts of AGROVOC or of the UNESCO Thesaurus.

### See them on an ontology

The **Summary** page of an ontology shows its categories, subjects and keywords:

![Categories, subjects and keywords on the Summary page of an ontology]({% include figure_url.html file="taxonomy_summary.png" %})

- Click a **category** to open the Browse page filtered on this category.
- Click a **subject** to open the corresponding concept in the reference thesaurus, in a new tab. Its label is shown in the language of the interface, when the thesaurus has it.
- **Keywords** are only text: they are not links.

### Groups and Categories page

**Explore > Groups and Categories** (`/groups` and `/categories`) lists all the groups and all the categories of the portal, in two tabs. Each card shows the name, the acronym, the number of ontologies and the first ontologies; a category also shows a link to its definition and its sub-categories (**Show sub categories**). The button with the braces `{ }` next to each tab opens the same list in the REST API.

![The Categories tab of the Groups and Categories page]({% include figure_url.html file="taxonomy_categories.png" %})

### Filter the ontologies

The **Browse** page has the filters **Categories** and **Groups**, next to the filters on languages, formality levels and types. Several filters are combined: you only get the ontologies that match all of them. A filter is also an address you can share: `/ontologies?categories=AGRI&groups=D2KAB` lists the ontologies that are in the category AGRI and in the group D2KAB. There is no filter on subjects or keywords.

### Set them on your ontology

If you administer an ontology:

- **Categories** and **Groups**: open **Edit ontology information** and tick them. You can only choose among those that the administrators of the portal created.
- **Subjects**: in the metadata of the version (see [Submit an ontology]({{ site.baseurl }}/user-guide/lifecycle/submit/OntoPortal)), search the subject in the **Subjects** field and add it. If the portal has no reference thesaurus yet, the form says that its administrators must set the `themeTaxonomy` field in the administration console.
- **Keywords**: type them in the metadata of the version.

### Create groups and categories (portal administrators)

Groups and categories are created, edited and deleted in the **Groups** and **Categories** tabs of the administration console. They can also be managed with the API, see [Administer a portal with the API]({{ site.baseurl }}/developer-guide/developer-information/api_administration). The reference thesaurus for the subjects is given by the field `themeTaxonomy` of the portal.

### In the REST API

```bash
# All the categories (with their parents) and all the groups
curl -H "Authorization: apikey token=$APIKEY" "$API/categories?display=name,acronym,parentCategory"
curl -H "Authorization: apikey token=$APIKEY" "$API/groups?display=name,acronym,ontologies"

# The groups and categories of an ontology
curl -H "Authorization: apikey token=$APIKEY" "$API/ontologies/AGROVOC?display=group,hasDomain"

# The keywords and subjects of a version
curl -H "Authorization: apikey token=$APIKEY" "$API/ontologies/CL/latest_submission?display=keywords,hasDomain"
```

The attribute `hasDomain` holds the **categories** on the ontology and the **subjects** on its versions.
