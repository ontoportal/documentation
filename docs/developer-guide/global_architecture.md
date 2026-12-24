---
title: Ontoportal Architecture
summary: A global overview of how Ontoportal works
layout: default
status: Draft
parent: Developer Guide
permalink: /developer-guide/global_architecture
nav_order: 2
---

# Ontoportal Architecture
{: .no_toc }

```mermaid
flowchart TB
  accTitle: Ontoportal architecture, overview
  accDescr: The web user interface calls the Ontologies API through its Ruby client. The API uses the model layer, made of Ontologies Linked Data and Goo, and the services: search, annotator, recommender and cron. The model layer and the services keep their data in the storage: the triple store, Redis, Solr and the other stores.

  subgraph UI["User interface"]
    direction TB
    web["<b>Web UI</b><br/>Ruby on Rails"] --> client["<b>Ontologies API client</b><br/>Ruby"]
  end
  subgraph API["API layer"]
    api["<b>Ontologies API</b><br/>controller layer<br/>Ruby / Sinatra"]
  end
  subgraph MODEL["Model layer"]
    direction TB
    ld["<b>Ontologies Linked Data</b><br/>models"] --> goo["<b>Goo</b><br/>Graph Oriented Objects"]
  end
  subgraph SERVICE["Service layer"]
    direction TB
    reco["Recommender"]
    search["Search"]
    annot["Annotator"]
    cron["Cron"]
  end
  subgraph STORAGE["Storage"]
    direction TB
    triple[("<b>4store or AllegroGraph</b><br/>ontology graphs, metadata,<br/>REST mappings, users")]
    redis[("<b>Redis</b><br/>caches, queues, annotator data")]
    solr[("<b>Apache Solr</b><br/>search index")]
  end
  client --> api
  api --> MODEL
  api --> SERVICE
  MODEL --> STORAGE
  SERVICE --> STORAGE
```

Ontoportal is a multilayer application composed with the following components
1. TOC
{:toc}

## Frontend Architecture

```mermaid
flowchart LR
  accTitle: Frontend architecture
  accDescr: The Ruby on Rails web UI calls the Ontologies API through the Ontologies API client, a Ruby library. The web UI also calls a third-party API, Ontolobridge, and uses a MySQL database for the licenses and users of the virtual appliance.

  subgraph UI["User interface"]
    web["<b>Web UI</b><br/>Ruby on Rails"] --> client["<b>Ontologies API client</b><br/>Ruby"]
  end
  client --> api["<b>Ontologies API</b><br/>controller layer<br/>Ruby / Sinatra"]
  web --> mysql[("<b>MySQL</b><br/>virtual appliance<br/>licenses and users")]
  subgraph EXT["Third-party API"]
    onto["<b>Ontolobridge</b>"]
  end
  web --> onto
```

### User Interface

A Ruby on Rails application that implement all our UI views and behaviors 

Find its code here: [https://github.com/ontoportal/ontoportal_web_ui]( https://github.com/ontoportal/ontoportal_web_ui)


### Backend API Client
It's a Ruby API client for the UI, that converts ruby code in the UI project to an HTTP call for the backend API

Find its code here: [https://github.com/ontoportal/ontologies_api_ruby_client]( https://github.com/ontoportal/ontologies_api_ruby_client)

Find its documentation here: [https://github.com/ontoportal/ontologies_api_ruby_client]( https://github.com/ontoportal/ontologies_api_ruby_client)

## Backend Architecture

```mermaid
flowchart TB
  accTitle: Backend architecture
  accDescr: The Ontologies API controller layer calls the model layer, Ontologies Linked Data, and three services: the recommender, the search service and the annotator. Ontologies Linked Data uses Goo and its SPARQL client, and the OWL API, to reach the triple store, and it also uses Redis and the ontology artifacts. The cron service works on Ontologies Linked Data, the search service and the annotator. The recommender calls the annotator. The search service writes to Solr. The annotator uses Redis and the Mgrep engine, which reads the Mgrep dictionary.

  subgraph API["API layer"]
    api["<b>Ontologies API</b><br/>controller layer<br/>Ruby / Sinatra"]
  end
  subgraph MODEL["Model layer"]
    ld["<b>Ontologies Linked Data</b><br/>models"]
    goo["<b>Goo</b><br/>Graph Oriented Objects"]
    sparql["<b>SPARQL client</b><br/>Ruby"]
    owl["<b>OWL API</b><br/>Java"]
  end
  subgraph SERVICE["Service layer"]
    reco["Ontology Recommender<br/>service"]
    search["Search service"]
    annot["Annotator service"]
    cron["Cron service<br/>(ncbo_cron)"]
  end
  subgraph STORAGE["Storage"]
    triple[("<b>4store or AllegroGraph</b><br/>ontology graphs, metadata,<br/>REST mappings, users")]
    artifacts[("Ontology artifacts")]
    redis[("<b>Redis</b><br/>application caches, annotator datastore,<br/>analytics data, processing queues")]
    solr[("<b>Apache Solr</b><br/>search index")]
  end
  subgraph MGREP["Mgrep"]
    engine["Mgrep engine"] --> dict["Mgrep dictionary"]
  end
  api --> ld
  api --> reco
  api --> search
  api --> annot
  ld --> goo --> sparql --> triple
  ld --> owl --> triple
  ld --> redis
  ld --> artifacts
  cron --> ld
  cron --> search
  cron --> annot
  reco --> annot
  search --> solr
  annot --> redis
  annot --> engine
```

### API controller

Provides a RESTful interface/server for accessing Ontoportal, it is in this component that we found all the routes/endpoints 
that can be called, e.g `/ontologies` to display all the ontology or `/search` to search for a term in the portal.

Find its code here: [https://github.com/ontoportal/ontologies_api](https://github.com/ontoportal/ontologies_api)

Find its documentation here:  the `/documentation` page of the REST API of each portal (e.g. [https://data.bioontology.org/documentation](https://data.bioontology.org/documentation))

### Backend models
Represent our Model layer and define all our Models (e.g Ontology, Class, User,..) and with their corespondent Services and Concerns, 
like Ontology processing or User Authentification.

Find its code here: [https://github.com/ontoportal/ontologies_linked_data](https://github.com/ontoportal/ontologies_linked_data)


### Goo (Graph Oriented Objects)
Goo is a Ruby library that provides ORM-alike capabilities to interact with RDF/SPARQL backends. 
Goo provides a DSL for defining schemas for objects and controls how they get validated, serialized, saved and retrieved from the triplestore. 

Find its code here: [https://github.com/ontoportal/goo](https://github.com/ontoportal/goo)



