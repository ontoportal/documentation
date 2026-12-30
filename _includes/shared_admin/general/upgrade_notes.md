# Upgrade Notes

What to check or change when you move an installation to a newer release, newest first. The items come from the *Upgrade notes*, *Changed* and *Removed* sections of the release notes of the four components: the web interface (`ontoportal_web_ui`), the API (`ontologies_api`), `ncbo_cron` and `ontologies_linked_data`. The release notes stay the reference. This page starts at 3.6.0: coming from an older version, read every section between yours and the one you move to.

The commands to run are in [Upgrading]({{site.baseurl}}/administration-guide/container/upgrading) for a container installation.

## 3.7.0

Release notes: [web interface](https://github.com/agroportal/ontoportal_web_ui/releases/tag/v3.7.0), [API](https://github.com/agroportal/ontologies_api/releases/tag/v3.7.0), [ncbo_cron](https://github.com/agroportal/ncbo_cron/releases/tag/v3.7.0), [ontologies_linked_data](https://github.com/agroportal/ontologies_linked_data/releases/tag/v3.7.0).

### Before you upgrade

| What | Why |
|---|---|
| Ruby 3.4.13 on every host (web interface, API, `ncbo_cron`) | The three components moved to this version. The web interface is now on Rails 8.1. |
| Node 18 or later, on the machine that builds the web interface | Requirement of the new front-end build. |
| Java 17 on the host of `ncbo_cron` | The OOPS! pitfall scan needs it (it runs `bin/oops.jar` of `ontologies_linked_data`). |

### Settings

| Setting | Change |
|---|---|
| Flags `ENTITY_GRAPH` and `WEBVOWL` | New, off by default. They turn on the Graph tab of the class pages and the WebVOWL tab of the ontology pages. |
| `$FOOPS_URL` | Removed. The `FOOPS` flag alone turns FOOPS! on. |
| `$SENTERY_DSN` | Renamed `$SENTRY_DSN`. |
| `$SENTRY_ENVIRONMENT` | New, in the web interface and in the API. |
| `$SENTRY_TRACES_SAMPLE_RATE`, `$SENTRY_PROFILES_SAMPLE_RATE` | New, in the web interface. |

### What behaves differently

- **API key.** A request is no longer accepted without a key just because it carries the `Referer` header of a portal. Only the examples of the `/documentation` page of the API still work without a key. A script or a tool that relied on the `Referer` needs an API key.
- **Processing.** FOOPS!, OOPS! and WebVOWL data are computed when an ontology is processed (new steps of `ncbo_ontology_process`), and no longer on each visit for FOOPS!. See [Troubleshooting submissions]({{site.baseurl}}/administration-guide/ontologies/troubleshooting_submissions).
- **`ncbo_ontology_import`.** It imports the submission history under any acronym and links the agents of the same portal. It no longer replaces the contacts of the source with the admin user, no longer copies the API key of a local user into the pull location, and no longer stops on attributes that your portal does not have. See [Copying external ontologies]({{site.baseurl}}/administration-guide/ontologies/copying_external_ontologies).
- **Removed script.** `ncbo_ontology_generate_metrics_files` was broken and is gone.

## 3.6.1

Release notes: [web interface](https://github.com/agroportal/ontoportal_web_ui/releases/tag/v3.6.1), [API](https://github.com/agroportal/ontologies_api/releases/tag/v3.6.1), [ncbo_cron](https://github.com/agroportal/ncbo_cron/releases/tag/v3.6.1).

- **Crop Ontology files.** The format `XLSX` is renamed `TDV5`. Existing submissions still point to `.../ontology_formats/XLSX`: re-point them to `TDV5` on each instance.

## 3.6.0

Release notes: [web interface](https://github.com/agroportal/ontoportal_web_ui/releases/tag/v3.6.0), [API](https://github.com/agroportal/ontologies_api/releases/tag/v3.6.0), [ncbo_cron](https://github.com/agroportal/ncbo_cron/releases/tag/v3.6.0).

- **Federation.** `$PORTALS_INSTANCES` is removed. The connections to the other portals are now managed in Site Administration: enter the API keys again there. See [Setup Federation]({{site.baseurl}}/user-guide/federation/setup_federation).
- **Building from source.** The API follows the `master` branch of `ncbo_cron` and `ontologies_linked_data` instead of `development`, and `ncbo_cron` follows `master` of `ontologies_linked_data`.
