# Configuring Ontology Permissions 

```Diff
! This section needs review for accuracy.
```

## Via the User Interface

To restrict ontology downloads via the UI,
list the acronyms of the ontologies in the `$NOT_DOWNLOADABLE` setting
of the UI configuration file (`config/bioportal_config_{environment}.rb`):
```ruby
$NOT_DOWNLOADABLE = ["ACR1", "ACR2"]
```
This will prevent the “Downloads” column in the Submissions table 
from appearing on ontology summary pages.

## Via the REST endpoint

If you want to restrict downloads via the REST endpoint, 
you need to modify your environment configuration files 
(e.g., production.rb, staging.rb, etc.) in your ontologies_api project. 
The production.rb file should contain a `config.restrict_download` property,
in the `LinkedData::OntologiesAPI.config` block:
```ruby
config.restrict_download = ["ACR1", "ACR2"]
```
The API then answers download requests for these ontologies with an error 403. See the [sample configuration file](https://github.com/ontoportal/ontologies_api/blob/master/config/environments/config.rb.sample).