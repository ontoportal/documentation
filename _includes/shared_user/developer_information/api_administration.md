## Administer a portal with the API

Most of the content of a portal is managed in the web interface. Some tasks are only possible with the REST API: creating groups and categories, managing slices, loading mappings in bulk, changing the role of a user. This page gives `curl` commands for these tasks, and for the other operations that are often scripted.

### Before you start

- Write operations need the API key of an **administrator** account, unless stated otherwise. Find your API key in your Account settings.
- Replace `https://data.example.org` with the address of the REST API of the portal, and keep your API key in a variable so that it does not end up in your shell history or in scripts you share:

```bash
export API=https://data.example.org
export APIKEY=YOUR_API_KEY
```

- Every call sends the key in a header: `-H "Authorization: apikey token=$APIKEY"`.
- The reference of every resource, with its attributes and the allowed operations, is at `$API/documentation`.
- `PUT` and `POST` create an object and return it (status 201). `PATCH` modifies an existing object and `DELETE` removes it: both return no content (status 204). A `PATCH` replaces the whole value of each attribute you send, it does not add to it.
- Try your commands on a test portal first. A deletion cannot be undone.

### Users

Users create their own account in the web interface. Use the API to read users or to change a role.

```bash
# One user
curl -H "Authorization: apikey token=$APIKEY" $API/users/USERNAME

# Create a user
curl -X PUT -H "Content-Type: application/json" \
     -H "Authorization: apikey token=$APIKEY" \
     -d '{"email": "user@example.org", "password": "A_PASSWORD"}' \
     $API/users/USERNAME

# Give the administrator role
curl -X PATCH -H "Content-Type: application/json" \
     -H "Authorization: apikey token=$APIKEY" \
     -d '{"role": ["ADMINISTRATOR"]}' \
     $API/users/USERNAME

# Delete a user
curl -X DELETE -H "Authorization: apikey token=$APIKEY" $API/users/USERNAME
```

The roles are `LIBRARIAN` (the default), `ADMINISTRATOR` (can modify any resource) and `DEVELOPER`. Only an administrator can set a role. A user can also be the administrator of one ontology only: see [Ontologies and submissions](#ontologies-and-submissions).

### Groups and categories

Groups and categories are created with the API only. A category can then be assigned to an ontology in the web interface. A group can only be assigned with the API.

```bash
# List
curl -H "Authorization: apikey token=$APIKEY" $API/groups
curl -H "Authorization: apikey token=$APIKEY" $API/categories

# Create a category
curl -X PUT -H "Content-Type: application/json" \
     -H "Authorization: apikey token=$APIKEY" \
     -d '{"acronym": "French_translation", "name": "French translation", "description": "Your text"}' \
     $API/categories/French_translation

# Edit a category
curl -X PATCH -H "Content-Type: application/json" \
     -H "Authorization: apikey token=$APIKEY" \
     -d '{"name": "Translation in French"}' \
     $API/categories/French_translation

# Delete a category
curl -X DELETE -H "Authorization: apikey token=$APIKEY" $API/categories/French_translation
```

Groups work the same way, at `$API/groups/ACRONYM`:

```bash
curl -X PUT -H "Content-Type: application/json" \
     -H "Authorization: apikey token=$APIKEY" \
     -d '{"acronym": "UMLS", "name": "Unified Medical Language System", "description": "Your text"}' \
     $API/groups/UMLS
```

To put an ontology in a group and in categories, send the full lists. They replace the previous ones, so to remove an ontology from a group, send the list without it. The categories are given in `hasDomain`:

```bash
curl -X PATCH -H "Content-Type: application/json" \
     -H "Authorization: apikey token=$APIKEY" \
     -d '{"group": ["UMLS"], "hasDomain": ["French_translation"]}' \
     $API/ontologies/ACRONYM
```

For a whole group, run this command for each ontology in a small script.

### Ontologies and submissions

An **ontology** holds the metadata that do not change from one version to another, such as its acronym. Each version is a **submission**, which holds the content and the other metadata. Creating and editing them in the web interface is easier and more complete. The API is useful to script a change on many ontologies.

```bash
# An ontology, its latest submission, a given submission
curl -H "Authorization: apikey token=$APIKEY" $API/ontologies/ACRONYM
curl -H "Authorization: apikey token=$APIKEY" "$API/ontologies/ACRONYM/latest_submission?display=all"
curl -H "Authorization: apikey token=$APIKEY" "$API/ontologies/ACRONYM/submissions/1?display=all"

# Create an ontology
curl -X PUT -H "Content-Type: application/json" \
     -H "Authorization: apikey token=$APIKEY" \
     -d '{"acronym": "MO", "name": "Movie Ontology", "administeredBy": ["USERNAME"]}' \
     $API/ontologies/MO

# Add a submission (a new version) from a file on the web
curl -X POST -H "Content-Type: application/json" \
     -H "Authorization: apikey token=$APIKEY" \
     -d '{"contact": [{"name": "A. Name", "email": "name@example.org"}],
          "ontology": "'$API'/ontologies/MO",
          "hasOntologyLanguage": "OWL",
          "released": "2013-01-01T16:40:48-08:00",
          "pullLocation": "http://www.movieontology.org/2010/01/movieontology.owl"}' \
     $API/ontologies/MO/submissions

# Modify the metadata of an ontology, here its administrators
curl -X PATCH -H "Content-Type: application/json" \
     -H "Authorization: apikey token=$APIKEY" \
     -d '{"administeredBy": ["USERNAME1", "USERNAME2"]}' \
     $API/ontologies/MO

# Delete an ontology, with all its submissions
curl -X DELETE -H "Authorization: apikey token=$APIKEY" $API/ontologies/MO
```

The properties of a submission are listed at `$API/submission_metadata`. To modify one, send a `PATCH` to `$API/ontologies/ACRONYM/submissions/NUMBER` with only the properties to change.

An ontology without `rdfs:subClassOf` relations cannot show a tree of classes. Declare it as flat:

```bash
curl -X PATCH -H "Content-Type: application/json" \
     -H "Authorization: apikey token=$APIKEY" \
     -d '{"flat": true}' $API/ontologies/ACRONYM
```

To find why an ontology failed to be parsed, read the log of its latest submission, which an administrator of the ontology can request. Filter it by severity:

```bash
curl -H "Authorization: apikey token=$APIKEY" "$API/ontologies/ACRONYM/admin/log?severity=error"
```

#### Private ontologies

An ontology is public unless its `viewingRestriction` is `private`. In that case, only its administrators and the users listed in `acl` can see it:

```bash
curl -X PATCH -H "Content-Type: application/json" \
     -H "Authorization: apikey token=$APIKEY" \
     -d '{"viewingRestriction": "private", "acl": ["USERNAME1", "USERNAME2"]}' \
     $API/ontologies/ACRONYM
```

### Mappings

Users can create mappings in the web interface. With the API, you can also read, create and delete them, and load many at once. A mapping cannot be modified: delete it and create it again.

```bash
# Mappings between two ontologies, or of one ontology
curl -H "Authorization: apikey token=$APIKEY" "$API/mappings?ontologies=ACRONYM1,ACRONYM2"
curl -H "Authorization: apikey token=$APIKEY" "$API/ontologies/ACRONYM/mappings"

# Create a mapping
curl -X POST -H "Content-Type: application/json" \
     -H "Authorization: apikey token=$APIKEY" \
     -d '{"creator": "USERNAME",
          "relation": ["http://www.w3.org/2004/02/skos/core#exactMatch"],
          "comment": "Same label",
          "classes": {"http://purl.bioontology.org/ontology/STY/T071": "STY",
                      "http://semanticscience.org/resource/SIO_000000": "SIO"}}' \
     $API/mappings

# One mapping, with the last part of its identifier
curl -H "Authorization: apikey token=$APIKEY" $API/mappings/MAPPING_ID

# Delete a mapping, with its complete identifier (a URL) encoded
curl -X DELETE -H "Authorization: apikey token=$APIKEY" $API/mappings/ENCODED_COMPLETE_ID
```

Only the mappings created by users (with the web interface or the API) have an identifier. The ones that the portal generates, between classes with the same URI or with the same labels, are not stored, so they cannot be read or deleted one by one.

In `classes`, each key is the URI of a class and each value is the acronym of the ontology that contains it.

To load many mappings, put them in a JSON file and upload it. The file is an array of mappings written as above:

```bash
curl -X POST -H "Authorization: apikey token=$APIKEY" \
     -F "file=@mappings.json" $API/mappings/load
```

The answer lists the mappings that were created and the errors.

### Projects

Any logged-in user can create a project that uses ontologies of the portal, in the web interface or with the API:

```bash
curl -X POST -H "Content-Type: application/json" \
     -H "Authorization: apikey token=$APIKEY" \
     -d '{"creator": ["USERNAME"], "acronym": "IBC", "name": "Computational Biology Institute",
          "homePage": "http://www.ibc-montpellier.fr", "description": "Short description",
          "contacts": "A. Name", "institution": "University of Montpellier",
          "ontologyUsed": ["PCO", "PO"]}' \
     $API/projects
```

### Slices

A slice restricts the portal, in the web interface and in the API, to a subset of its ontologies. Slices are reached at their own sub-domain, such as `crop.example.org`. Slices must be enabled in the configuration of the portal, and the sub-domain must point to the web application.

```bash
# List the slices
curl -H "Authorization: apikey token=$APIKEY" $API/slices

# Create a slice
curl -X POST -H "Content-Type: application/json" \
     -H "Authorization: apikey token=$APIKEY" \
     -d '{"acronym": "myslice", "name": "My slice", "description": "Short description",
          "ontologies": ["PCO", "PO"]}' \
     $API/slices

# Change the ontologies of a slice: send the complete list
curl -X PATCH -H "Content-Type: application/json" \
     -H "Authorization: apikey token=$APIKEY" \
     -d '{"ontologies": ["PCO", "PO", "AGRO"]}' \
     $API/slices/myslice

# Delete a slice
curl -X DELETE -H "Authorization: apikey token=$APIKEY" $API/slices/myslice
```

Each group can have a slice with the same ontologies. This call creates the missing slices and updates the existing ones to match their group:

```bash
curl -H "Authorization: apikey token=$APIKEY" $API/slices/synchronize_groups
```

To send a call to one slice only, add its acronym in the parameter `ncbo_slice`: `$API/ontologies?ncbo_slice=myslice`.
