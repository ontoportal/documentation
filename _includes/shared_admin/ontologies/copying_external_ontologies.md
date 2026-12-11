# Copying external ontologies

You probably know that OntoPortal ontologies can be loaded from an external web location,
and that OntoPortal can automatically check the external location (by default every day at 18:00) to see if the location's content has changed.
If the content has changed, OntoPortal will attempt to load and parse the new content as an ontology submission.

This convenience can be extended by the administrator to perform ontology mirroring from other OntoPortal instances,
or from the BioPortal system itself. 
_As long as an ontology download is accessible from a remote OntoPortal or BioPortal instance,_
you can set up the local ontology to point to that download location as the ontology source.
This will cause your local system to mirror changes from the remote ontology.

To find the the download location of an ontology, go to the Submissions section of the Summary page of that ontology.
Under the Downloads heading, control-click on the appropriate link in the first line (usually either 'OWL' or 'SKOS').
Copy the link using the pop-up menu, and use it as the source URL for your ontology.
You can also use the API link directly: `{remote_api_url}/ontologies/{ACRONYM}/download?apikey={your_api_key}`.
Please replace the API key at the end of the link with the API key of the account you use to access the remote system.
(Ideally that will be a dedicated account that you have created for your local system's access to the remote system.
This lets the remote system know that it is your OntoPortal instance performing the downloads.)

## Migrating ontologies with a script

If you want to migrate publicly visible ontologies 
from BioPortal or previous NCBO Virtual Appliance versions into a new Appliance, 
you can do so via a script.

The programmatic migrations are not officially supported, but 
the Appliance distribution includes a script that can be used to import ontologies.

Go to `utils/bioportal_ontologies_import.rb` in the `virtual_appliance` folder of your Virtual Appliance (`/srv/ontoportal/virtual_appliance` for 3.x, `/opt/ontoportal/virtual_appliance` for 4.x) to view this script. Set `SOURCE_APIKEY` in the environment, and modify the `SOURCE_API` and `ONTOLOGIES_TO_IMPORT` variables.

ncbo_cron also provides a script that imports ontologies from another OntoPortal instance:
```
bin/ncbo_ontology_import -o ACRONYM1,ACRONYM2 --from {remote_api_url} --from-apikey {remote_api_key} --admin-user {local_admin_user}
```

{: .note }
> Container installation: run this command in the `ncbo_cron` container. See [Operating the Portal]({{site.baseurl}}/administration-guide/container/operations).
