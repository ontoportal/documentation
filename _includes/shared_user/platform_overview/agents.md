## Agents

An agent is a person or an organization with a role in an ontology: creator, contributor, publisher, funder, etc. The same agent is used in the metadata of all the ontologies, so you can see everything a person or an organization contributed to.

Agents are not user accounts: a person can be an agent without having an account on the portal, and the reverse.

Each portal can turn the Agents pages on or off. When they are off, only the administrators see them.

### Find an agent

- Open **Explore > Agents** to see the list, with the affiliations and the number of usages of each agent. **Not used** means that the agent has no role in the current version of any ontology.
- Search by name, acronym, email or identifier in this list, or type a name in the [search box]({{ site.baseurl }}/user-guide/platform_overview/search_box/{{ page.portal }}).
- On the page of an ontology, click an agent to open its profile.

### The profile of an agent

| Section | Content |
|---|---|
| **Information** | Identifier, email, homepage and affiliations |
| **Has a role in** | The ontologies where the agent has a role, and which one |
| **Collaborators** (person) | The other agents with a role in the same ontologies |
| **Affiliated agents** (organization) | The agents affiliated with this organization |
| **Statistics** | The number of ontologies for each role |
| **Related themes** | The categories, subjects and keywords of these ontologies |

### Add an agent

You need to be logged in. Use **Create agent** on the Agents page, or add the agent directly while you edit the metadata of an ontology. Search for the agent first, to avoid duplicates.

| Field | Person | Organization |
|---|---|---|
| Name (required) | Yes | Yes. The portal suggests organizations from the [ROR](https://ror.org/) registry and fills in the form |
| Identifier | [ORCID](https://orcid.org/) | ROR |
| Email | Yes | No |
| Acronym, homepage | No | Yes |
| Affiliations | One or more organizations | No |

Fill in the identifier whenever it exists: two agents cannot have the same one, which prevents duplicates. The email is displayed on the profile, so only enter an address that can be public.

### Edit or delete an agent

An agent can be edited by the user who created it and by the administrators of the portal. Administrators can also change its roles in several ontologies at once, from **Usages**, and delete the agents that are not used.

Agents are also created automatically from the metadata in the source file of the ontologies. The same person can then appear several times, with different spellings: contact the administrators of the portal if you find duplicates.

### With the API

| Request | Result |
|---|---|
| `GET /agents` | All the agents |
| `GET /agents/{id}?display=all` | One agent, with its usages |
| `GET /ontologies/{ACRONYM}/agents` | The agents of an ontology |
| `GET /search/agents?query={text}` | Search |

An [API key]({{ site.baseurl }}/developer-guide/developer-information/api_key) is needed.
