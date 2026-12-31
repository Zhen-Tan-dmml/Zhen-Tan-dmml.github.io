---
permalink: /terms/
title: "Privacy"
academic: true
author_profile: false
---

## Website visits

On zhen-tan-dmml.github.io, this archived site stores a random identifier in your browser to estimate how many distinct browsers visit. A new visit begins after 30 minutes without a page load. Clearing site data or switching browsers can count you again.

At the start of a visit, your browser asks [GeoJS](https://www.geojs.io/privacy/) to estimate your city and state or region from your IP address. GeoJS receives your IP address and the site’s domain. The request omits cookies, the random identifier and the page address. Your browser saves the last page load time to avoid repeating the lookup during the visit.

Your browser sends the identifier, browser time zone and any estimated country, region and city names to a counter hosted on ChatGPT Sites. The counter stores a hash of the identifier, the first known country, the last page load time and a visit count. A separate tally counts visits by approximate area. If a city or region is unavailable, the tally may use a matching time zone in countries with several zones. VPNs, mobile networks and device settings can affect these estimates.

Only the site owner can see the detailed totals. Each area tally keeps the time of the most recent visit so the owner can sort locations by recency. It contains no browser identifiers or list of individual visit times. The counter database does not store IP addresses, names, precise locations, browsing histories or referring pages.

Visits to this archive are counted separately from visits to [the current website](https://zhentan-ai.github.io/). They appear only in the owner’s private report and do not affect the public visitor map. Each address has its own browser identifier and opt-out setting.

## Your choices

The counter and GeoJS lookup respect Global Privacy Control and Do Not Track. You can also turn off counting for this browser below. This removes the local visitor identifier and last page load time and prevents future counting and location lookups while the preference is saved. Past counts remain. Clearing site data also clears your preference. The light or dark theme preference is saved separately.

<button type="button" class="zt-btn" id="visit-preference" hidden>Stop counting this browser</button>

## Hosting

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection) hosts this site and logs IP addresses for security. The counter’s hosting providers also process network requests. External sites linked here have their own privacy policies.

For questions, [email {{ site.author.name }}](mailto:{{ site.author.email }}).
