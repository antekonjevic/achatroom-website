---
layout: layouts/doc.njk
title: Legal notice
description: "Who provides A Chat Room, and how to reach them."
permalink: legal-notice.html
---
{%- macro blank(value, name) -%}{% if value %}{{ value }}{% else %}<span class="fill">[{{ name }}]</span>{% endif %}{%- endmacro -%}
Information about the provider of {{ facts.name }}, the app and this website, as the EU's rules for information-society services require.

- **Provider:** {{ blank(facts.legal.entity, "legal entity name") }}
- **Seat:** {{ blank(facts.legal.address, "seat") }}, Croatia
{% if facts.legal.vatId %}- **VAT ID:** {{ facts.legal.vatId }}
{% endif -%}
- **Register:** {{ blank(facts.legal.register, "register and number") }}
- **Email:** [{{ facts.contact }}](mailto:{{ facts.contact }})

Where the app's server and this website are hosted, and what they see, is in the [privacy policy](privacy.html).

## Disputes

The [terms](terms.html) say which law applies. Write to us first: most problems are solved by email. We are not obliged to take part in dispute resolution before a consumer arbitration board and do not.

## Licences

- The server and the protocol are published under the AGPL-3.0 and CC BY 4.0 licences: [GitHub]({{ facts.repoUrl }}).
- The iPhone app is proprietary. It contains no third-party code; it uses Apple's frameworks only.
- The name "{{ facts.name }}" and the app icon are not covered by those licences.
