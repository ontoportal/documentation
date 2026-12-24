## MCP server

<span class="label label-new">New in 3.7</span>

The MCP server lets an AI assistant answer questions about the content of the portal. MCP, the Model Context Protocol, is a standard way for an assistant to call tools on a server. Here, the server gives the assistant read-only access to the SPARQL endpoint of the portal: the assistant writes the queries itself and answers from the live data, not from what it remembers. The page of the portal explains it and gives what you need to connect. It is public, no login is needed. Open it from **Explore** > **MCP Server**. Its address is `/mcp`. The screenshots show AgroPortal.

![The MCP server page: the approach on the left, the server URL and the set-up on the right]({% include figure_url.html file="mcp_page.png" %})

### How it works

The assistant talks to the MCP server, and the server talks to the SPARQL endpoint. A plain SPARQL query on the portal is easy to get wrong: the fields that look like Dublin Core are OMV here, the metadata are split in several named graphs, and a query on the wrong graph returns no row and no error. So the server does more than pass the queries. It gives the assistant:

- a **schema card**: every metadata graph with all its predicates, the layout of the graphs and some worked query patterns;
- an **ontology lookup**, so that a name or an acronym gives the real IRI of the ontology and its current content, instead of a guess;
- a **guarded execution**: the writes are refused, the size of the results is capped, and every failure or empty result comes back with advice to repair the query. The assistant reads it and tries again.

The data of the portal are structured records, linked by a fixed set of predicates. Exact queries (joins, filters, counts) answer the questions better than a similarity search, which is why the server uses SPARQL and not retrieval.

### Connect your assistant

The **Server URL** is at the top right of the page, with a button to copy it. On AgroPortal it is `https://mcp.agroportal.eu/`. The transport is Streamable HTTP, and no account and no API key are needed. Add the URL to your client, and restart it if it loads its servers at startup. Each snippet of the page has a copy button too.

| Client | What to do |
|---|---|
| Claude Code | `claude mcp add --transport http agroportal https://mcp.agroportal.eu/` |
| opencode | `opencode mcp add agroportal --url https://mcp.agroportal.eu/` |
| VS Code | In `.vscode/mcp.json`, add a server `agroportal` with `"type": "http"` and `"url": "https://mcp.agroportal.eu/"` |
| Claude, web and desktop apps | **Settings** > **Connectors** > **Add custom connector**, then paste the server URL |
| Other clients | Any client that supports the Streamable HTTP transport works. Use the server URL, with no authentication |

### The tools

The page lists four tools. Your assistant chooses them by itself.

| Tool | What it does |
|---|---|
| `get_schema_card` | Gives every metadata graph with its predicates and usage counts, the layout of the graphs, the categories, the groups and some worked query patterns |
| `resolve_ontology` | Gives the IRI of an ontology, from its name or acronym, and the named graph that holds its current content |
| `run_sparql` | Runs a read-only, guarded query. It returns the rows, or a failure with advice to repair the query |
| `list_terms` | Lists the subject categories or the groups, with their IRIs |

The server also has two tools that draw a result, for the clients that can show MCP Apps: `show_class_graph` draws a class with its ancestors and the terms it points to, like the Graph tab of the details page, and `show_fair_score` shows the FAIR score of an ontology and the questions it misses.

### Questions to try

![The questions to try, and the tools]({% include figure_url.html file="mcp_questions_tools.png" %})

The page proposes questions in six groups: content, size and current version, categories, groups and licenses, people and organizations, projects, and missing data. Each one is chosen for a mistake that assistants often make on the portal, and a note says which. A button copies the question. For example:

- *In AgroPortal, what are the French and Spanish labels of the AGROVOC concept "maize"?* It reads the content of the ontology and its language tags.
- *In AgroPortal, which 5 ontologies in the Plants category have the most classes, counting only their current version?* The sizes are in the metrics graph, and only the current version counts.
- *In AgroPortal, which ontologies have no license in their current version?* An absent field, without borrowing the license of an archived version.

The questions name the portal, and you can ask in another language, for instance in French. Check the answers: they come from an AI assistant, and the links to the ontologies, the classes and the projects lead to the pages of the portal.

### Good to know

- The server reads the SPARQL endpoint, so a private ontology is not available: see the [SPARQL]({{ site.baseurl }}/user-guide/platform_overview/sparql/{{ page.portal }}) page.
- Each tool call, with its query, is logged to improve the service. No IP address and no account is recorded.

### Use another server (portal administrators)

The **MCP Server** entry is always in the **Explore** menu. The address shown on the page is the environment variable `MCP_URL` of the web interface. When it is not set, the page shows the server of AgroPortal, `https://mcp.agroportal.eu/`. To show your own server, set `MCP_URL` to its address, for example `MCP_URL="https://mcp.example.org/"`.
