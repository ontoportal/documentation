# Docker Installation

New installations of OntoPortal use Docker. The [`ontoportal_docker`]({{site.docker_repo}}) repository describes the whole portal in a single `docker-compose.yml` and provides an `ontoportal` script to start, stop, update and deploy it.

The services run from the published OntoPortal images (API, web interface and `ncbo_cron`) and from standard images for the backing services. An nginx container is the only public entry point: it serves the web interface on port 80 and the API on port 9393.

The pages below go from a first local instance to a public portal:

1. [Installing]({{site.baseurl}}/administration-guide/docker/installing): requirements, first start, default account.
2. [Configuration]({{site.baseurl}}/administration-guide/docker/configuration): the `.env` file, image versions, reverse proxy, FAIRness scores.
3. [TLS and HTTPS]({{site.baseurl}}/administration-guide/docker/tls_https): serving the portal over HTTPS.
4. [Upgrading]({{site.baseurl}}/administration-guide/docker/upgrading): moving to newer images.

Once the portal runs, the [Managing Content]({{site.baseurl}}/administration-guide/ontologies/) section applies whatever the installation method.
