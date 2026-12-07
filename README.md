# ehdkacjswo.github.io

Source of [ehdkacjswo.github.io](https://ehdkacjswo.github.io): Doam Lee's portfolio and blog, in English (`/`) and Korean (`/ko/`).

Jekyll 4 with no theme. `.github/workflows/pages-deploy.yml` builds and deploys every push to `main` to GitHub Pages.

## Where things live

- `_data/home.yml`: home page and nav copy in both languages
- `_includes/home.html`: home page markup, shared by `index.html` and `ko/index.html`
- `_posts/`: blog posts in Markdown (`lang: ko` for Korean posts)
- `assets/`: CSS, motion, diagrams and icons; `assets/gsap/` holds GSAP and ScrollTrigger for the home charts

## Run locally

```shell
bundle install
bundle exec jekyll serve
```

## License

See [LICENSE](LICENSE). Icon sources and licences are listed in `assets/icons/icons-credits.json`.
