---
layout: default
title: Administration Guide
nav_order: 2
nav_icon: server
has_children: true
has_toc: false
permalink: /administration-guide/
version: "v32"
---

{% include admin_nav.html %}

# OntoPortal Administration Guide

Installation and maintenance documentation for OntoPortal. It focuses on system administration.
This software is provided by the <a href="https://ontoportal.org">OntoPortal Alliance</a>. 

OntoPortal can be installed from containers (Docker Compose or Kubernetes) or from the {{site.opva}}. The Virtual Appliance remains supported for existing installations. New installations should use Docker. See [Installation Methods]({{site.baseurl}}/administration-guide/general/installation_methods) to compare them.

This software is provided by the <a href="https://bmir.stanford.edu">Stanford Center for Biomedical Informatics Research</a> (BMIR) and the <a href="https://ontoportal.org">OntoPortal Alliance</a>.

The OntoPortal source code is open source, under a 2-clause BSD license. The packaged {{site.opva}} requires a license, provided free to individual users for their own research and to non-profit and educational institutions. See our <a href="{{site.baseurl}}/administration-guide/general/licensing">licensing page</a> for more information.

When something is specific to a version of the Appliance (current version: {{site.release_version}}), the page displays alternative pages.

<hr>

<h2 class="text-delta">Table of contents</h2>

{%- assign admin_sections = site.pages | where: "parent", page.title | where_exp: "item", "item.grand_parent == nil" | sort: "nav_order" -%}
<ul>
{%- for section in admin_sections -%}
  <li>
    <a href="{{ section.url | relative_url }}">{{ section.title }}</a>{% if section.summary %} - {{ section.summary }}{% endif %}
    {%- assign subsections = site.pages | where: "parent", section.title | where_exp: "item", "item.nav_exclude != true" | sort: "nav_order" -%}
    {%- if subsections.size > 0 -%}
    <ul>
      {%- for sub in subsections -%}
      <li><a href="{{ sub.url | relative_url }}">{{ sub.title }}</a>{% if sub.summary %} - {{ sub.summary }}{% endif %}</li>
      {%- endfor -%}
    </ul>
    {%- endif -%}
  </li>
{%- endfor -%}
</ul>
