# Operating the Portal

This page covers the everyday operations of a [Docker Compose installation]({{site.baseurl}}/administration-guide/container/installing). Run the commands from the `ontoportal_docker` directory.

{: .warning }
To restart the portal, always use `./ontoportal start --no-provision`. Without `--no-provision`, and with `./ontoportal clean`, all data is deleted.

The services of `docker-compose.yml` are `nginx`, `api`, `ui`, `ncbo_cron`, `fairness`, `solr`, `virtuoso`, `redis`, `mgrep`, `db` (MySQL) and `cache` (memcached). Only nginx is reachable from outside, on port 80 for the web interface and 9393 for the API.

## Status and logs

| To see | Command |
|---|---|
| The state of every container, with its health check | `docker compose ps` |
| The API log | `./ontoportal logs api` |
| The web interface log | `./ontoportal logs ui` |
| The output of any service | `docker compose logs -f <service>` |
| The `ncbo_cron` logs (scheduler, pull) | `docker compose exec ncbo_cron ls logs/` |

The parsing log of an ontology is in the repository volume, in `/srv/ontoportal/data/repository/<ACRONYM>/<submission>/parsing.log` inside the `ncbo_cron` container.

## Running an `ncbo_cron` script

The scheduler runs in the `ncbo_cron` container. To run one of its scripts or rake tasks, start a one-off container, as provisioning does:

```bash
docker compose run --rm ncbo_cron bundle exec bin/ncbo_ontology_process -o STY
docker compose run --rm ncbo_cron bundle exec rake user:adminify[username]
```

To see the jobs waiting in the processing queue:

```bash
docker compose exec ncbo_cron bundle exec bin/ncbo_cron --view-queue
```

See the [ncbo-cron Reference]({{site.baseurl}}/administration-guide/management/ncbo_cron) for the other scripts.

## Reprocessing or reindexing one ontology

The administration API queues the steps you name for the latest submission of an ontology, and the scheduler runs them. For example, to reindex `STY` for search:

```bash
curl -X PUT -H "Authorization: apikey token=<ADMIN_API_KEY>" \
  "http://localhost:9393/admin/ontologies/STY?actions=index_search,index_properties"
```

The available steps are `process_rdf`, `generate_labels`, `resolve_reified_definitions`, `extract_metadata`, `index_all_data`, `index_search`, `index_properties`, `run_metrics`, `process_annotator`, `diff`, `generate_foops` and `remote_pull`. The API key must belong to an administrator.

## Annotator dictionary

After processing, the annotator cache of an ontology is built with:

```bash
docker compose run --rm ncbo_cron bundle exec bin/ncbo_ontology_annotate_generate_cache -o STY -d
docker compose restart mgrep
```

`-d` regenerates the mgrep dictionary, and mgrep only reads it when it starts.

## Data and backups

The data is kept in named volumes, prefixed with the project name `ontoportal_docker_`:

| Volume | Content |
|---|---|
| `virtuoso_data` | The triple store: ontologies, accounts, notes, projects and all metadata |
| `mysql_data` | The database of the web interface |
| `repository` | Submitted ontology files and parsing logs |
| `solr_data` | The search index |
| `mgrep_dictionary` | The annotator dictionary |
| `reports`, `fairness_cache`, `cron_logs` | Reports, FAIRness scores, `ncbo_cron` logs |

Redis runs without persistence: its content (caches, processing queue) is lost when its container restarts.

To back up a volume, stop the containers (`docker compose stop`), archive the volume, then start the portal again with `./ontoportal start --no-provision`. For example:

```bash
docker run --rm -v ontoportal_docker_mysql_data:/data -v "$PWD/backup":/backup alpine \
  tar czf /backup/mysql_data.tgz -C /data .
```

Back up at least `virtuoso_data`, `repository` and `mysql_data`. The search index and the annotator dictionary can be rebuilt by reprocessing the ontologies.
