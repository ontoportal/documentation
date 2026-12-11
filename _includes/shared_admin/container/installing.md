# Installing with Docker Compose

## Requirements

- [git](https://git-scm.com/downloads)
- [Docker](https://docs.docker.com/engine/install/) with the [Compose plugin](https://docs.docker.com/compose/install/) (`docker compose`)
- Enough memory and disk for the triple store and the search index: see [System Requirements]({{site.baseurl}}/administration-guide/general/system_requirements).

The API, web interface and `ncbo_cron` images are published for `amd64` and `arm64`. The triple store (Virtuoso) and annotator (mgrep) images are `amd64` only; on an `arm64` machine, such as a Mac with Apple Silicon, Docker runs them under emulation.

## First start

```bash
git clone {{site.docker_repo}}.git
cd ontoportal_docker
./ontoportal start
```

On the first run, the script copies `.env.sample` to `.env`, pulls the images, builds the FAIRness service, starts all the containers and provisions the portal:

- it creates an administrator account `admin` with the password `password`;
- it loads a small starter ontology (`STARTER_ONTOLOGY` in `.env`, `STY` by default) from the copy in `data/ontologies/`, without contacting any other portal.

Change the administrator password as soon as the portal is reachable by others.

Use `./ontoportal start --no-provision` to start an empty portal instead.

The portal is then available at:

- web interface: <http://localhost>
- API: <http://localhost:9393>

## Everyday commands

| Command | Effect |
|---|---|
| `./ontoportal start [api\|ui]` | Start the whole portal, or only the API or the web interface |
| `./ontoportal stop [api\|ui]` | Stop the containers |
| `./ontoportal logs api\|ui` | Show the logs of the API or the web interface |
| `./ontoportal update [api\|ui]` | Pull the latest images (see [Upgrading]({{site.baseurl}}/administration-guide/container/upgrading)) |
| `./ontoportal clean [-f]` | Remove all containers **and data volumes** (local testing only) |
| `./ontoportal help` | List the commands |

## Troubleshooting

- **Check that every container runs**: `docker compose ps`, from the `ontoportal_docker` directory. A container that keeps restarting usually shows the cause in its logs (`docker compose logs <service>`).
- **Read the application logs**: `./ontoportal logs api` or `./ontoportal logs ui`.
- **Port 80 or 9393 already in use**: change `NGINX_HTTP_PORT` or `NGINX_API_PORT` in `.env`, and update `UI_URL` and `API_URL` to match (see [Configuration]({{site.baseurl}}/administration-guide/container/configuration)).
- **An ontology has no FAIRness score**: scores come from a cache; rebuild it as described in [Configuration]({{site.baseurl}}/administration-guide/container/configuration#fairness-scores).

## Next steps

Set the portal name, URLs and image versions in [Configuration]({{site.baseurl}}/administration-guide/container/configuration), then [TLS and HTTPS]({{site.baseurl}}/administration-guide/container/tls_https) for a public portal.
