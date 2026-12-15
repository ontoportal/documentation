# Submitting Ontologies

You can add an ontology using the OntoPortal Admin User at `http://{ip_address_of_appliance}/ontologies/new`.
The ncbo_cron project is configured to automatically process any new ontologies 
every 5 minutes (see the <a href="{{site.baseurl}}/administration-guide/management/ncbo_cron">ncbo_cron reference</a>). 

The ontology processing includes:
* Parsing any new, unparsed ontologies
* Calculating a set of metrics for these ontologies
* Indexing these ontologies for use with search
* Processing the ontology for use with the annotator


## As an OntoPortal user with the UI

Users submit ontologies from the web interface, as described in the User Guide:
[Prepare an ontology]({{site.baseurl}}/user-guide/lifecycle/prepare/OntoPortal) and
[Submit new ontologies]({{site.baseurl}}/user-guide/lifecycle/submit/OntoPortal).

{: .note }
> The User Guide describes the current web interface (`ontoportal_web_ui`, used by container installations).
> The Virtual Appliance ships an older interface: the button on the Browse page is `Submit New Ontology`,
> and a first form describes the ontology, then a second one its first _submission_ (version).

## As an OntoPortal user with the API

Information on submitting ontologies via the API is provided at the <a href="http://data.bioontology.org/documentation#OntologySubmission">BioPortal API documentation on submissions</a>, or in your own OntoPortal installation's API documentation.

## Manually reparsing (as a developer) in the scripting environment

The <a href="https://github.com/ncbo/ncbo_cron/blob/master/bin/ncbo_ontology_process">ncbo_ontology_process</a> script
reprocesses the latest submission of one or more existing ontologies (`-o ACRONYM1,ACRONYM2`, or `-a` for all ontologies; `-t` to choose the processing tasks). To add a new ontology, use the web interface or the API.

To manually reparse an ontology, you need to ssh into the system and run ncbo_ontology_process script after switching to ontoportal user:

```
# from the shell:
sudo su - ontoportal
cd /srv/ontoportal/ncbo_cron
bin/ncbo_ontology_process -o ONTOLOGY_ACRONYM 

```

{: .note }
> Container installation: run these commands in the `ncbo_cron` container. See [Operating the Portal]({{site.baseurl}}/administration-guide/container/operations).

## How do I know if an ontology has parsed?

The OntoPortal Web UI will cache old information about ontologies for 60 seconds. After parsing is complete, just refresh the ontology summary page to see the status for the most recent submission listed under the "Submissions" table.

In addition, you can look at the REST service directly, which will always give you the most updated information. To do this, visit the following URL:

`http://{your_appliance_ip_or_domain_name}:8080/ontologies/{ontology_acronym}/latest_submission?include=all`

You can look for the submissionStatus attribute to get the status.

If you are looking at an ontology that should have been parsed some time ago, 
you can look at the Ontology Administration tab of the Administration Console page.
See <a href="{{site.baseurl}}/administration-guide/ontologies/troubleshooting_submissions">Troubleshooting Submissions</a> for more information.

## Is there a log file for parsing?

Parsing progress is logged in the ontology submission repository folder: 

OntoPortal versions 3.0 and higher: `/srv/ontoportal/data/repository/{ontology acronym}/{submission id}`<br />
Older versions: `/srv/ncbo/repository/{ontology acronym}/{submission id}`

You can also see the latest log from the Ontology Administration tab of the Administration Console page.
See <a href="{{site.baseurl}}/administration-guide/ontologies/troubleshooting_submissions">Troubleshooting Submissions</a> for more information

For further information about ontology parsing, 
please see <a href="{{site.baseurl}}/user-guide/lifecycle/prepare/OntoPortal">Prepare an ontology for submission</a>
and <a href="{{site.baseurl}}/administration-guide/ontologies/troubleshooting_submissions">Troubleshooting Submissions</a>