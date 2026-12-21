---
title: Publications
permalink: /publication/
layout: page
---
{% comment %} The list comes from _data/publications.yml — edit that file to add a paper or patent. {% endcomment %}
{% assign patents = site.data.publications | where: "type", "patent" | sort: "year" | reverse %}
{% assign papers  = site.data.publications | where: "type", "paper"  | sort: "year" | reverse %}

<h2>Granted U.S. Patents <span class="count">({{ patents.size }})</span></h2>
<ol class="pubs" reversed>
{% for p in patents %}<li><span class="year">{{ p.year }}</span> {{ p.citation | markdownify | remove: '<p>' | remove: '</p>' }}{% if p.pdf %} <a class="pdf" href="{{ p.pdf | relative_url }}">PDF</a>{% endif %}{% if p.link %} <a class="pdf" href="{{ p.link }}">Link</a>{% endif %}</li>
{% endfor %}</ol>

<h2>Selected Publications <span class="count">({{ papers.size }})</span></h2>
{% assign by_year = papers | group_by: "year" %}
{% for g in by_year %}
<h3 class="year-h">{{ g.name }}</h3>
<ul class="pubs">
{% for p in g.items %}<li>{{ p.citation | markdownify | remove: '<p>' | remove: '</p>' }}{% if p.pdf %} <a class="pdf" href="{{ p.pdf | relative_url }}">PDF</a>{% endif %}{% if p.link %} <a class="pdf" href="{{ p.link }}">Link</a>{% endif %}</li>
{% endfor %}</ul>
{% endfor %}
