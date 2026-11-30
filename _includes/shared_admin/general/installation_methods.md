# Installation Methods

OntoPortal can be installed in two ways.

| Method | For | Where to start |
|---|---|---|
| **Containers** (Docker Compose or Kubernetes) | New installations | [Container Installation]({{site.baseurl}}/administration-guide/container/) |
| **Virtual Appliance** | Existing installations | [Virtual Appliance Installation]({{site.baseurl}}/administration-guide/steps/) |

The Virtual Appliance remains supported for existing installations. New installations should use Docker.

## Containers

The API, the web interface, the scheduled jobs (`ncbo_cron`) and their services run from published images, so no code is built on the server. They can be run:

- with **Docker Compose**, on a single server: the [`ontoportal_docker`]({{site.docker_repo}}) repository runs a complete portal behind an nginx reverse proxy. See [Installing with Docker Compose]({{site.baseurl}}/administration-guide/container/installing).
- on **Kubernetes**, for deployments that need to scale: see [Deploying on Kubernetes]({{site.baseurl}}/administration-guide/container/kubernetes).

## Virtual Appliance

The {{site.opva}} is a virtual machine image (OVA, or an AMI on Amazon Web Services) with OntoPortal preinstalled. It is distributed by [Stanford BMIR](https://bmir.stanford.edu/), based on the BioPortal codebase, and in a custom version by [INRAE MISTEA](https://mistea.montpellier.hub.inrae.fr/), based on the AgroPortal codebase. Using it requires a free license (see [Licensing]({{site.baseurl}}/administration-guide/general/licensing)). See [Virtual Appliance Installation]({{site.baseurl}}/administration-guide/steps/).
