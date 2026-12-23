## Statistics

The Statistics page shows how the portal grows: the number of ontologies, users, projects and agents, month after month. It is public, no login is needed. Open it from **Explore** > **Statistics**, or with **See details** in the figures block of the homepage. Its address is `/statistics`.

![The Statistics page: four cards with the totals and a chart of their evolution]({% include figure_url.html file="statistics_page.png" %})

### What the page shows

- **Four cards**, for Ontologies, Users, Projects and Agents: the current total and, below it, the change since the previous month (for example "+3 this month").
- **A chart** with the total of each month since the first data. The description above the cards gives the number of years it covers. Click an entry of the legend to show or hide its curve: Agents is hidden at first.
- **A table** with one row per month, the most recent first. It gives the totals of the month and **Ontology visits**, the number of visits during that month. Choose 10, 25, 50, 100 or all the rows on the page.

### How the numbers are counted

| Column | Counted |
|---|---|
| **Ontologies** | An ontology is counted from the month of its first recorded visit. |
| **Users**, **Projects** | From the month of their creation. |
| **Agents** | From the month of their creation. Agents without a creation date are counted in the first month of the chart, so the curve of the agents does not start at zero. |
| **Ontology visits** | The visits of all the ontologies during the month. It is not a running total. |

- The current month is not over: its row changes until the end of the month.
- The page keeps its data for 24 hours. A new user, project or ontology can take up to a day to appear.
- Ontologies and visits come from the analytics of the portal, see below. An ontology that nobody visited is not counted.

### Get the visits with the API

The visits of each ontology are available in the API, by month:

```bash
API=https://data.agroportal.eu
# The visits of every ontology, for one month
curl -H "Authorization: apikey token=$APIKEY" "$API/analytics?year=2026&month=11"
# Every month of one ontology
curl -H "Authorization: apikey token=$APIKEY" "$API/ontologies/PATO/analytics"
```

The answer gives, for each ontology, the visits by year and month, for example `{"CL": {"2026": {"11": 47238}}}`. Without `year` and `month`, `/analytics` returns every month of every ontology. See [API Key]({{ site.baseurl }}/developer-guide/developer-information/api_key) to get your key.

The creation dates used for the users, the projects and the agents are the `created` field of each of them, in `/users`, `/projects` and `/agents`.

### Set up the visits (portal administrators)

The visits come from the Google Analytics data that the portal retrieves with a regular job of `ncbo_cron`. Without it, the Ontologies and Ontology visits columns have no data to show. See [Google Analytics Management]({{ site.baseurl }}/administration-guide/management/google_analytics_management) to configure it.
