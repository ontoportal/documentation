
### Representation language of the file

In the **Representation language** field, choose the model of the file that you submit: **OWL**, **OBO**, **SKOS**, **UMLS** or **TDV5**. When you choose one, the form shows a short help for it. The UMLS files are the Turtle files made by the UMLS2RDF tool, and the SKOS files must follow the [SKOS support]({{ site.baseurl }}/user-guide/lifecycle/skos_support/{{ page.portal }}) page.

### Crop Ontology files (TDV5)

<span class="label label-new">New in 3.6</span>

**TDV5** is the Crop Ontology template: an Excel file where each row describes a variable with its trait, its method and its scale. {{ page.portal }} converts it to OWL when it processes the submission, so that the crop dictionary can be browsed like any ontology. Choose **TDV5** as the representation language and upload the `.xlsx` file. The form links to the Crop Ontology guidelines for the template.

The file must have:

- a sheet named `Template for submission`;
- the columns `Variable name`, `Trait name`, `Method name`, `Scale name` and `Variable ID`, filled in every row. The `Trait ID`, `Method ID` and `Scale ID` can stay empty: the portal generates them.

The identifiers of the converted classes are built from the **URI** of the submission, so fill this field. In the result, each variable, trait, method and scale is a class, with the definitions and the synonyms of the template. The categories of a scale are classes under it, and the variables are linked to their trait, method and scale. The converted ontology declares the CC BY 4.0 license, and its label is the name of the crop followed by "ontology".

If the file does not follow the template, for instance when the sheet or a required column is missing, the step that checks the file fails: it is shown in the processing status of the submission, and the processing log gives the reason. Fix the file and submit it again.

### Metadata read from the file

When a submission is processed, {{ page.portal }} reads metadata from the file itself and fills the fields that you left empty. What you typed in the form is kept.

Some metadata are read only once: the creators (`hasCreator`), contributors (`hasContributor`), curators (`curatedBy`), translators (`translator`), publishers (`publisher`), funders (`fundedBy`), endorsers (`endorsedBy`), the copyright holder (`copyrightHolder`), the keywords (`keywords`) and the domain (`hasDomain`). If the previous version already has a value for one of them, the new version takes this value, and the portal does not read the file again for it. So the agents and the keywords that you completed by hand are not duplicated or replaced when you submit a new version. To change one of them, edit it in the metadata of the version.
