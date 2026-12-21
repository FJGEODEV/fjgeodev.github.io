---
title: Publications
permalink: /publication/
layout: page
---
{% comment %} The list comes from _data/publications.yml — edit that file to add a paper or patent. {% endcomment %}
{% assign patents = site.data.publications | where: "type", "patent" | sort: "year" | reverse %}
{% assign papers  = site.data.publications | where: "type", "paper"  | sort: "year" | reverse %}

<div class="pub-tools">
  <input type="search" id="pub-search" placeholder="Search title, co-author, venue, year…" aria-label="Search publications">
  <div class="chips">
    <button class="chip active" data-filter="all" type="button">All <span>{{ site.data.publications.size }}</span></button>
    <button class="chip" data-filter="patent" type="button">Patents <span>{{ patents.size }}</span></button>
    <button class="chip" data-filter="paper" type="button">Papers <span>{{ papers.size }}</span></button>
  </div>
  <p class="pub-empty" id="pub-empty" hidden>No matches.</p>
</div>

<section class="pub-section" data-type="patent">
<h2>Granted U.S. Patents <span class="count">({{ patents.size }})</span></h2>
<ol class="pubs" reversed>
{% for p in patents %}<li class="pub"><span class="year">{{ p.year }}</span> {{ p.citation | markdownify | remove: '<p>' | remove: '</p>' }}{% if p.pdf %} <a class="pdf" href="{{ p.pdf | relative_url }}">PDF</a>{% endif %}{% if p.link %} <a class="pdf" href="{{ p.link }}">Link</a>{% endif %}</li>
{% endfor %}</ol>
</section>

<section class="pub-section" data-type="paper">
<h2>Selected Publications <span class="count">({{ papers.size }})</span></h2>
{% assign by_year = papers | group_by: "year" %}
<div class="timeline">
{% for g in by_year %}
<div class="tl-year">
<h3 class="year-h">{{ g.name }}</h3>
<ul class="pubs">
{% for p in g.items %}<li class="pub"><span class="year" hidden>{{ p.year }}</span>{{ p.citation | markdownify | remove: '<p>' | remove: '</p>' }}{% if p.pdf %} <a class="pdf" href="{{ p.pdf | relative_url }}">PDF</a>{% endif %}{% if p.link %} <a class="pdf" href="{{ p.link }}">Link</a>{% endif %}</li>
{% endfor %}</ul>
</div>
{% endfor %}
</div>
</section>
