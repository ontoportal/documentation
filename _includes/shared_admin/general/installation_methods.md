# Installation Methods

OntoPortal can be installed in three ways.

| Method | For | Where to start |
|---|---|---|
| **Docker** | New installations | [Docker Installation]({{site.baseurl}}/administration-guide/docker/) |
| **Kubernetes** | Larger deployments that already run Kubernetes | [`ontoportal-deployment`](https://github.com/ontoportal/ontoportal-deployment) (access on request at <{{site.support_email}}>) |
| **Virtual Appliance** | Existing installations | [Virtual Appliance Installation]({{site.baseurl}}/administration-guide/steps/) |

The Virtual Appliance remains supported for existing installations. New installations should use Docker.

## Docker

The [`ontoportal_docker`]({{site.docker_repo}}) repository runs a complete portal with Docker Compose: the API, the web interface, the scheduled jobs (`ncbo_cron`) and their services (triple store, Solr, Redis, MySQL, memcached), behind an nginx reverse proxy. It uses the published OntoPortal images, so no code is built on the server. See [Docker Installation]({{site.baseurl}}/administration-guide/docker/).

## Kubernetes

The [`ontoportal-deployment`](https://github.com/ontoportal/ontoportal-deployment) repository provides resources to deploy the same containers on Kubernetes, for deployments that need to scale. It requires familiarity with container orchestration. Access to this repository is limited: contact <{{site.support_email}}>.

## Virtual Appliance

The {{site.opva}} is a virtual machine image (OVA, or an AMI on Amazon Web Services) with OntoPortal preinstalled. It is distributed by [Stanford BMIR](https://bmir.stanford.edu/), based on the BioPortal codebase, and in a custom version by [INRAE MISTEA](https://mistea.montpellier.hub.inrae.fr/), based on the AgroPortal codebase. Using it requires a free license (see [Licensing]({{site.baseurl}}/administration-guide/general/licensing)). See [Virtual Appliance Installation]({{site.baseurl}}/administration-guide/steps/).
