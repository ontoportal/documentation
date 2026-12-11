# OntoPortal Documentation

Source of the OntoPortal documentation, published at <https://ontoportal.github.io/documentation>.

It has three guides:

- **User Guide**: using an OntoPortal portal (browse, search, submit ontologies, federation).
- **Administration Guide**: installing a portal (containers or Virtual Appliance) and operating it.
- **Developer Guide**: the API, the development environment, contributing to the code.

An index for language models and agents is published at <https://ontoportal.github.io/documentation/llms.txt>.

## Repository layout

| Path | Content |
|---|---|
| `docs/` | One file per page: title, URL and place in the navigation, then an include |
| `_includes/shared_admin/`, `_includes/shared_user/` | The text of the pages |
| `assets/images/ontoportal/` | Images |
| `redirects/` | Redirects from the former URLs |
| `llms.txt` | Index for language models, generated from the pages |

## Build locally

With Ruby 3:

```bash
bundle install
bundle exec jekyll serve
```

Or with Docker only:

```bash
docker run --rm -it -v "$PWD":/srv/site -w /srv/site -p 4000:4000 ruby:3.3 \
  bash -c "bundle install && bundle exec jekyll serve --host 0.0.0.0"
```

The site is then at <http://localhost:4000/documentation/>.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The documentation is under the BSD 2-Clause License ([LICENSE](LICENSE)). The theme, [Just the Docs](https://github.com/just-the-docs/just-the-docs), is under the MIT License ([LICENSE.txt](LICENSE.txt)).
