# The artefacts of the portal, five at a time
curl -H "Authorization: apikey token=$APIKEY" "$API/mod-api/artefacts?pagesize=5"

# One artefact, with only some of its attributes
curl -H "Authorization: apikey token=$APIKEY" \
     "$API/mod-api/artefacts/AGROVOC?display=acronym,title,description,language"

# Its latest distribution (version), and its catalogue record
curl -H "Authorization: apikey token=$APIKEY" "$API/mod-api/artefacts/AGROVOC/distributions/latest"
curl -H "Authorization: apikey token=$APIKEY" "$API/mod-api/artefacts/AGROVOC/record"

# The concepts of a SKOS artefact (for an OWL ontology, use resources/classes)
curl -H "Authorization: apikey token=$APIKEY" "$API/mod-api/artefacts/AGROVOC/resources/concepts?pagesize=5"

# One term, by its URI (encoded)
curl -H "Authorization: apikey token=$APIKEY" \
     "$API/mod-api/artefacts/AGROVOC/resources/http%3A%2F%2Faims.fao.org%2Faos%2Fagrovoc%2Fc_7156"

# Search the terms of all the artefacts, then the descriptions of the artefacts
curl -H "Authorization: apikey token=$APIKEY" "$API/mod-api/search/content?query=soil&pagesize=5"
curl -H "Authorization: apikey token=$APIKEY" "$API/mod-api/search/metadata?query=AGROVOC"
