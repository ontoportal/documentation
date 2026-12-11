# Virtuoso Configuration

{: .note }
> This page is under construction.

[Virtuoso](https://virtuoso.openlinksw.com/) is the RDF triple-store of the container installation, and the store most portals are moving to from 4store.

## Container installation

The [Docker Compose installation]({{site.baseurl}}/administration-guide/container/installing) runs Virtuoso from the `tenforce/virtuoso` 7.2.5 image, with SPARQL update enabled and the default settings of the image. Nothing needs to be configured to start a portal. The settings for a portal in production, memory in particular, remain to be documented.

## Virtual Appliance

Detailed instructions will be documented here soon. In the meantime, see [agroportal/project-management#229](https://github.com/agroportal/project-management/issues/229) for the current status and pointers.
