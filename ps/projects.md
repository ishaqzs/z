---
layout: page
title: پروژې
permalink: /ps/projects/
lang: ps
nav: true
nav_order: 3
---

# زموږ پروژې

دلته د زرغونه ګروپ پروژې او نوښتونه وړاندې کېږي.

{% assign sorted_projects = site.projects | sort: "importance" %}
{% if sorted_projects.size > 0 %}
  <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      <div class="col mb-4">
        <article class="card h-100">
          <div class="card-body">
            <h2 class="card-title h5"><a href="{{ project.url | relative_url }}">{{ project.title }}</a></h2>
            {% if project.description %}<p class="card-text">{{ project.description }}</p>{% endif %}
          </div>
        </article>
      </div>
    {% endfor %}
  </div>
{% else %}
  <p>د پروژو معلومات به ډېر ژر دلته خپاره شي.</p>
{% endif %}
