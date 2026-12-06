---
title: How this blog is built
description: Jekyll 4 with no theme, deployed to GitHub Pages by a GitHub Actions workflow, with posts in English or Korean.
tags: [jekyll, github-pages, ci-cd]
---

This site replaced a stock Jekyll theme with a small set of hand-written layouts. It is still a
plain GitHub Pages site: Markdown posts in a Git repository, built and deployed on every push to
`main`.

## The build

GitHub Pages can build Jekyll itself, but only with an old, fixed set of plugins. A GitHub Actions
workflow removes that limit: it installs Ruby, runs `jekyll build`, checks the output with
`html-proofer` and publishes the `_site` folder with `actions/deploy-pages`.

{% raw %}
```yaml
- name: Build site
  run: bundle exec jekyll b -d "_site${{ steps.pages.outputs.base_path }}"
  env:
    JEKYLL_ENV: production
```
{% endraw %}

Three plugins do the rest: `jekyll-feed` for the RSS feed, `jekyll-seo-tag` for the share and
search tags, and `jekyll-sitemap`.

## Writing a post

A post is one Markdown file in `_posts/`, named with its date:

```text
_posts/2026-12-06-how-this-blog-is-built.md
```

Its front matter sets the title, a one-line description and the tags. A post in Korean adds
`lang: ko`, which sets the page language for screen readers and search engines and loads a Korean
font.

```yaml
---
title: 쿠버네티스 노트
description: 한 줄 요약
tags: [kubernetes]
lang: ko
---
```

## Light and dark

The site follows the reader's system setting. The button beside the email link switches it, and
the choice is kept in `localStorage` for the next visit.
