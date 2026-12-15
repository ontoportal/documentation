---
title: Contributing and Code of Conduct
layout: default
summary: How to ask questions, report bugs, suggest features and contribute code to OntoPortal
parent: Developer Guide
permalink: /developer-guide/code-of-conduct
nav_order: 11
nav_always: true
audience: []
---

1. TOC
{:toc}

# Contributing to OntoPortal

Thanks for taking the time to contribute! OntoPortal is developed in the open by the OntoPortal Alliance, in the [ontoportal organisation](https://github.com/ontoportal) on GitHub. These are guidelines, not rules: use your best judgment, and feel free to propose changes to this page.

## Code of Conduct

Everyone taking part in OntoPortal (issues, pull requests, discussions, meetings) is expected to be respectful, welcoming and constructive. The [`ontologies_api`](https://github.com/ontoportal/ontologies_api/blob/master/CODE_OF_CONDUCT.md) repository applies the [Contributor Covenant](https://www.contributor-covenant.org/version/2/1/code_of_conduct/), version 2.1.

## I just have a question

Please don't open an issue to ask a question.

- For a question about a given portal (an ontology, an account, a page that does not work), contact the support of that portal; the address is on the portal.
- For a question about the OntoPortal software, write to <{{site.support_email}}>.

## Before you start

### Repositories

The main repositories are:

| Repository | Content |
|---|---|
| [`ontoportal_web_ui`](https://github.com/ontoportal/ontoportal_web_ui) | The web interface |
| [`ontologies_api`](https://github.com/ontoportal/ontologies_api) | The REST API |
| [`ncbo_cron`](https://github.com/ontoportal/ncbo_cron) | Scheduled jobs: ontology processing, indexing, metrics |
| [`ontologies_linked_data`](https://github.com/ontoportal/ontologies_linked_data), [`goo`](https://github.com/ontoportal/goo) | The data model and the triple store layer |
| [`ncbo_annotator`](https://github.com/ontoportal/ncbo_annotator), [`ncbo_ontology_recommender`](https://github.com/ontoportal/ncbo_ontology_recommender) | The Annotator and the Recommender |
| [`documentation`](https://github.com/ontoportal/documentation) | This documentation |

See the [OntoPortal architecture]({{site.baseurl}}/developer-guide/global_architecture) for how they fit together.

### Development environment

To work on the code, set up a [development environment]({{site.baseurl}}/developer-guide/development-environment): the [frontend]({{site.baseurl}}/developer-guide/development-environment/frontend_environment) for the web interface, the [backend]({{site.baseurl}}/developer-guide/development-environment/backend_environment) for the API and the jobs. To run a complete portal, use the [Docker Compose installation]({{site.baseurl}}/administration-guide/container/installing).

## How can I contribute?

### Reporting bugs

Bugs are tracked as GitHub issues, in the repository concerned. Before opening one, search the open and closed issues of that repository: if the problem is already reported and the issue is still open, add a comment to it. If you find a closed issue that looks like your problem, open a new one and link the old one.

A good bug report has:

- **a clear and descriptive title**;
- **the exact steps to reproduce the problem**, with links to the portal pages or the ontology concerned, and copy-pasteable snippets;
- **what you observed**, and **what you expected instead**;
- **when it happened**, so that the logs can be checked;
- **the portal and its version**, or for your own installation, how it is installed (containers or Virtual Appliance, version);
- **your browser and its version**, for a problem in the web interface.

### Suggesting enhancements

Enhancements are also tracked as GitHub issues, in the repository concerned. Describe:

- the enhancement, step by step;
- the current behaviour, and the behaviour you would like instead, with screenshots if they help;
- why it would be useful to most OntoPortal users.

### Pull requests

1. For a significant change, open an issue first to discuss it.
2. Test your code before submitting the pull request, and follow the existing style.
3. Include the matching documentation pages, in every guide concerned (User, Administration, Developer), as agreed at the OntoPortal Workshop 2026.
4. Check that the automated checks of the pull request pass.

Reviewers may ask for changes, tests or design work before the pull request is accepted.

To contribute to this documentation, see [How to contribute to the doc]({{site.baseurl}}/developer-guide/how-to-contribute-doc).
