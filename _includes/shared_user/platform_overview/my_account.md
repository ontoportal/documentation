## My account and my ontologies

When you are logged in, the menu with your user name, at the top right, has two entries: **Account settings** and **My ontologies**.

### Account settings

The account page (`/account`) groups what concerns you:

| Card | Content |
|---|---|
| **Personal Information** | Your name, email, username, ORCID and GitHub account. The pencil button edits them. |
| **Mailing list subscription** | A link that opens an email to subscribe to the mailing list of the portal. |
| **API Key** | Your API key, with a button to copy it, and a link to the API documentation. See [API Key]({{ site.baseurl }}/developer-guide/developer-information/api_key). |
| **Custom ontology set** | The ontologies you want to see on the portal, see below. |
| **Subscriptions** | The ontologies you follow, and the kind of notification you receive. |
| **Submitted ontologies** | The ontologies that you administer, with their views, and a button to upload a new one. |
| **Projects created** | The projects that you registered on the portal. |

If other users gave you access to private ontologies, an **Accessible ontologies** card lists them.

### My ontologies

**My ontologies** (`/my-ontologies`) lists the ontologies that you administer: the ones you submitted and the ones for which an administrator added you as **administrator**. It works like the [Browse]({{ site.baseurl }}/user-guide/platform_overview/tools/OntoPortal) page, restricted to these ontologies:

- Search by name or acronym, sort the list, and choose the format.
- **Show public ontology only**, **Show private ontology only**, **Show ontology views** and **Show retired ontologies only** switch on or off the corresponding ontologies.
- Filter by natural language, formality level, type, group, category or format.
- **Submit ontology** opens the [submission wizard]({{ site.baseurl }}/user-guide/lifecycle/submit/OntoPortal).

Until you administer an ontology, the page invites you to submit your first one.

### Custom ontology set

A portal can contain hundreds of ontologies. With a **custom ontology set**, you keep only those that matter to you: once it is saved, the portal hides all the other ontologies for you until you change or clear the set: the **Browse** page, the search and the annotator only use the ontologies of your set. Other users are not affected.

1. Open **Account settings**, find the card **Custom ontology set** and click **Select ontologies**.
2. Pick the ontologies in the list. **Ontologies advanced selection** opens a dialog to select by categories, groups, formality levels, format, natural languages or ontology types, with **Select all** and **Unselect all**, and options to show the ontology views or hide the retired ontologies.
3. Close the list of suggestions, then click **Save custom ontologies**. The portal confirms *Custom Ontologies were saved*, and the card shows your selection.

To go back to the whole portal, remove all the ontologies with **Clear selection** and save: the portal confirms *Custom Ontologies were cleared*.

- The set applies only when you are logged in. When you log in with a set, the portal tells you that the display is based on it.
- On a slice of the portal (a sub-portal that shows a part of the ontologies), the set is modified on the main site: the card gives you the link.
- The set also applies to the REST API when you use your API key: the list of ontologies (`/ontologies`), the search (`/search`) and the annotator (`/annotator`) only return your ontologies. Add `ignore_custom_ontologies=true` to a request to ignore the set. The set does not restrict the other calls: you can still read any ontology by its address, and the [MOD-API]({{ site.baseurl }}/developer-guide/developer-information/mod_api) and the [SPARQL editor]({{ site.baseurl }}/user-guide/platform_overview/sparql/OntoPortal) still see the whole portal.
- After you save or clear the set, the API can keep the previous answer for a short time (up to a minute).
