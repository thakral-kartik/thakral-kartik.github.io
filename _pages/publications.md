---
permalink: /publications/
title: "Publications"
author_profile: true
---
Also on [Google Scholar]({{ site.author.googlescholar }}) and [GitHub](https://github.com/{{ site.author.github }}).

{% assign years = site.data.publications | group_by: "year" | sort: "name" | reverse %}
{% for y in years %}
### {{ y.name }}
{% for p in y.items %}{% include pub.html pub=p %}{% endfor %}
{% endfor %}

## Patents

- **System, Apparatus, and Method to Detect Deepfakes.** R. Singh, M. Vatsa, K. Thakral, S. Mittal, S. Chhabra. Indian Patent No. 544678, granted 2024.
- **System for Unified Face Presentation Attack Detection.** M. Vatsa, R. Singh, K. Thakral, S. Mittal. Indian Patent No. 579618, granted 2026.
- **System and Method for Detecting Phylogenetic Alterations Within Deepfakes.** M. Vatsa, R. Singh, K. Thakral, H. Agarwal, K. Narayan, S. Mittal. Indian Patent No. 610635, granted 2024.
- **System and Method for Detection and Source Identification of Doctored Media on Social Media Platforms.** M. Vatsa, R. Singh, S. Kundu, H. Agarwal, K. Narayan, S. Mittal, K. Thakral. Indian Application No. 202311040916, filed 2023.
