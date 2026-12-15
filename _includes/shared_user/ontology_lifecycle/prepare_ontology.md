# {{ page.title }} for submission

Most submission problems come from the file itself. A few checks before submitting save time for you and for the administrators of {{page.portal}}.

## Supported formats

{{page.portal}} accepts OWL, OBO and SKOS {{page.atoms}}, through the web interface or the REST API.

OWL {{page.atoms}} are loaded with the [OWL API](https://github.com/owlcs/owlapi/wiki), which supports many serializations. The most common is RDF/XML; Turtle is usually smaller.

SKOS vocabularies must follow a few rules to be displayed properly: see [SKOS Support]({{site.baseurl}}/user-guide/lifecycle/skos_support/{{page.portal}}).

## Metadata

Describe the {{page.atom}} with good metadata: they make it findable and count in its FAIR score. The [Metadata guidelines]({{site.baseurl}}/user-guide/metadata_guidelines/{{page.portal}}) explain how to fill in each attribute.

## Limits

- **Size.** Very large files are hard to process: BioPortal has trouble with files above about 1.5 GB. Converting the file to Turtle reduces its size and can make it manageable.
- **Root classes and shape.** The class tree needs root classes that can be found. A {{page.atom}} that is not hierarchical, does not use the usual hierarchy relations, or has loops in its hierarchy cannot be shown as a tree. A {{page.atom}} with many classes and very few levels can be marked as "flat" by an administrator: its classes are then listed without the tree.

## Check the file before submitting

### With Protégé

Open the file in the [Protégé](https://protege.stanford.edu/) desktop application and look at its log: Protégé reports the problems it finds there. Protégé uses the same OWL API as {{page.portal}}: a file that Protégé cannot open without errors will not be parsed by {{page.portal}} either.

### With an RDF validator

Protégé sometimes fixes an error on its own and goes on, or misses it, for example characters such as `/`, `:`, `,` or `&` in a QName. {{page.portal}} can be stricter. An online validator, such as [RDF Playground](http://rdfplayground.dcc.uchile.cl/), finds these problems without installing anything. The root cause is often on the line reported, the line after it, or a few lines before.

### With rapper

[Rapper](https://librdf.org/raptor/rapper.html) is a strict RDF parser: it stops at the first error instead of doing its best. {{page.portal}} uses it after the OWL API, so a file that rapper accepts is less likely to fail. To check a file and count its triples:

```
rapper -c -i rdfxml my_ontology.owl
rapper -c -i turtle my_ontology.ttl
```

## Common problems

- **Characters that are not encoded in IRIs.** Accented, non-Latin or symbolic characters, and spaces, must be percent-encoded in IRIs. Looking for non-ASCII characters in the file usually finds the problem.
- **A malformed statement just before the error.** When a parser reports an error on a line, the statement before it may be the one that is not closed or not valid.
- **Custom properties entered at submission.** The properties entered in the submission form (for example the property used for definitions or preferred labels) must be full, valid IRIs.

If the {{page.atom}} still does not appear correctly after processing, contact the administrators of {{page.portal}}: they can see the processing logs.
