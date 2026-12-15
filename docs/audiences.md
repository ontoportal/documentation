---
layout: default
title: Documentation by profile
nav_order: 4
nav_icon: users
nav_always: true
permalink: /audiences/
---

# Documentation by profile

Each page of this documentation is labelled with the profiles of the readers it is written for. This page lists the pages for each profile.

{: .note }
The labels are being added. A profile with few pages shows what the documentation still lacks for these readers.

{% for family in site.data.audiences %}
## {{ family.family }}
{% for profile in family.profiles %}
### {{ profile.name }}
{: #{{ profile.id }} }

{{ profile.description }}

<button type="button" class="btn btn-outline audience-set" data-set-profile="{{ profile.id }}" data-profile-name="{{ profile.name }}">Show only these pages in the menu</button>

{% assign profile_pages = site.html_pages | where_exp: "item", "item.audience contains profile.id" | where_exp: "item", "item.nav_exclude != true" | sort: "url" %}
{% if profile_pages.size > 0 %}
<ul>
{%- for item in profile_pages %}
  <li><a href="{{ item.url | relative_url }}">{{ item.title | split: " @" | first }}</a>{% if item.parent %} <span class="text-grey-dk-000">({{ item.parent | split: " @" | first }})</span>{% endif %}</li>
{%- endfor %}
</ul>
{% else %}
*No page yet.*
{% endif %}
{% endfor %}
{% endfor %}
