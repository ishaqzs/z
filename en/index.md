---
layout: about
title: Home
permalink: /en
lang: en
subtitle: Ideas Into Reality
profile:
  align: right
  image: Isak_Khan.svg
  image_circular: false
  more_info: Logo
news: false
selected_papers: false
social: false
search: true
---

<style>
  .links {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    width: 100%;
    flex-wrap: wrap;
  }
  .links .leadership-dropdown {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
  }
  .links .leadership-dropdown-toggle {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    text-decoration: none;
  }
  .links .leadership-dropdown-toggle::after { display: none; }
  .links .submenu-chevron {
    display: inline-block;
    width: 12px;
    height: 12px;
    min-width: 12px;
    max-width: 12px;
    flex: 0 0 12px;
    fill: currentColor;
    vertical-align: middle;
    transition: transform 0.15s ease;
  }
  .links .leadership-dropdown.show .submenu-chevron { transform: rotate(180deg); }
</style>

<div style="width: 80%; max-width: 600px; margin: 0 auto;">
  <img src="{{ '/zarghuna.svg' | relative_url }}" alt="Zarghuna Group" style="display: block; width: 100%; height: auto;">
</div>

<p id="zarghuna-group-motto" style="text-align: center; font-weight: 300; font-size: 19px;">Ideas Into Reality</p>

<p style="font-weight: 300; font-size: 20px;">
  <span data-localized-company class="zarghuna-group-highlight" style="font-weight: 100; font-size: 30px; color: #008000 !important;">Zarghuna Group</span> transforms raw potential into thriving, multi-sector enterprises. We identify overlooked opportunities, build resilient operational foundations, and scale commercial ventures designed to endure.
  <span style="display: block;">We support promising small and overlooked businesses through financial backing, business development, and guidance toward international standards.</span>
  <span style="display: block;">We also have a dedicated, semi-independent branch that supports capable people who need financial backing to turn their ideas into reality. Our approach is grounded in practical action and creating lasting value for people.</span>
</p>

<div class="links">
  <li class="leadership-dropdown dropdown">
    <a class="btn btn-sm z-depth-0 dropdown-toggle leadership-dropdown-toggle" href="#" id="navbarDropdown-about-en" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Leadership
      <svg class="google-nav-icon submenu-chevron" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg>
    </a>
    <div class="dropdown-menu dropdown-menu-right" aria-labelledby="navbarDropdown-about-en">
      <a class="dropdown-item" href="{{ '/en/zarghuna-nurzai' | relative_url }}">Zarghuna Nurzai</a>
      <a class="dropdown-item" href="{{ '/en/pason-khan' | relative_url }}">Pason Khan</a>
    </div>
  </li>
  <a href="{{ '/en/projects' | relative_url }}" class="btn btn-sm z-depth-0" role="button">Projects</a>
  <a href="{{ '/en/zarghuna-foundation' | relative_url }}" class="btn btn-sm z-depth-0" role="button">Zarghuna Foundation</a>
</div>
