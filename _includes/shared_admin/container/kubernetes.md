# Deploying on Kubernetes

The [`ontoportal-deployment`](https://github.com/ontoportal/ontoportal-deployment) repository deploys OntoPortal on Kubernetes with a Helm chart. It uses the same images as the [Docker Compose installation]({{site.baseurl}}/administration-guide/container/installing), and is meant for deployments that need to scale. It requires familiarity with container orchestration and infrastructure management.

The repository provides:

- a Helm chart (`chart/ontoportal`), with profiles for a clean OntoPortal, an AgroPortal-style portal and MatPortal;
- settings for managed Kubernetes services: Amazon EKS, Azure AKS and Google GKE;
- Terraform files to install the chart on k3s;
- guides for backups, monitoring and high availability.

{: .note }
The repository describes itself as a deployment project, not a certified production release. Read its production readiness guide before opening a portal to the public.

## Where to start

| Goal | Guide |
|---|---|
| Run a portal on a single server or a laptop with k3s | [k3s tutorial](https://github.com/ontoportal/ontoportal-deployment/blob/main/docs/tutorial-k3s-laptop-server.md) |
| Test locally with Docker and Kind on Linux | [Kind tutorial](https://github.com/ontoportal/ontoportal-deployment/blob/main/docs/tutorial-kind-linux.md) |
| Prepare a public portal | [Production readiness](https://github.com/ontoportal/ontoportal-deployment/blob/main/docs/production-readiness.md) |

For the hardware needed, see [System Requirements]({{site.baseurl}}/administration-guide/general/system_requirements).
