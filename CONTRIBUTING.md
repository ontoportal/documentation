# Contributing to the OntoPortal Documentation

Corrections and new pages are welcome, from any member of the OntoPortal community.

## Small changes

Use the **Edit this page on GitHub** link at the bottom of each page. Most files under `docs/` only hold the page settings and an include line: the text itself is in `_includes/shared_admin/` (Administration Guide) or `_includes/shared_user/` (User and Developer Guides).

The page [How to contribute to the doc](https://ontoportal.github.io/documentation/developer-guide/how-to-contribute-doc) shows the steps with screenshots, including how to add images.

## Larger changes

1. Open an issue that explains the goal, so that it can be discussed first.
2. Open a pull request that refers to the issue. Keep one subject per pull request.
3. Build the site locally (see the [README](README.md)) and check the pages you changed.
4. Do not change existing URLs. If a page has to move, add a redirect in `redirects/`.

Larger reworks are currently prepared in [agroportal/documentation](https://github.com/agroportal/documentation) and then proposed to [ontoportal/documentation](https://github.com/ontoportal/documentation), which publishes the site.

## Documentation and code

A pull request that changes the behaviour of OntoPortal should come with the matching documentation pages, in every guide concerned, as agreed at the OntoPortal Workshop 2026.
