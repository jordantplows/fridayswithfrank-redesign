# Fridays With Frank — modern redesign

A modern, static redesign concept of [fridayswithfrank.com](https://fridayswithfrank.com), the official site of Frank Sloup.

- Plain HTML, CSS and JavaScript. No build step.
- Product images, the patch logo and photos of Frank come from the live site and are stored in `assets/img` (WebP).
- Every product button links to the matching product page on fridayswithfrank.com, so checkout stays on the existing store.
- The featured YouTube video loads only after a click (privacy-enhanced youtube-nocookie embed).

## Run locally

```bash
python3 -m http.server 8000
```

## Deploy (Render Static Site)

- Build command: *(none needed)* — use `echo "no build"` if a value is required
- Publish directory: `.`
