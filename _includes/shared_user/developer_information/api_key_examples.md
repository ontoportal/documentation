An API key is required for every API call. In the examples below, replace `https://data.example.org` with the address of the REST API of the portal, `ACRONYM` with the acronym of an {{ page.atom }}, and `YOUR_API_KEY` with your API key.

It can be provided in three ways:

- Using the `apikey` query string parameter:

```python
import requests

REST_URL = "https://data.example.org"
API_KEY = "YOUR_API_KEY"

res = requests.get(REST_URL + "/ontologies/ACRONYM", params={"apikey": API_KEY})
resource = res.json()
print(resource["name"], resource["@id"])
```

- Providing an authorization header: `Authorization: apikey token=YOUR_API_KEY`

```python
import json
import urllib.request

REST_URL = "https://data.example.org"
API_KEY = "YOUR_API_KEY"

def get_json(url):
    opener = urllib.request.build_opener()
    opener.addheaders = [("Authorization", "apikey token=" + API_KEY)]
    return json.loads(opener.open(url).read())

resource = get_json(REST_URL + "/ontologies/ACRONYM")
print(resource["name"], resource["@id"])
```

- When using a web browser to explore the API, if you provide your API key once with the query string parameter, it is stored in a cookie for the following requests. You can override it by providing a different API key in a new call.
