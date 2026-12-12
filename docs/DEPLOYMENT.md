# Web demo deployment

The repository includes an interactive static demo at the root `index.html`, with its six homepage images under `src/renderer/src/assets/`. The page is intentionally a lightweight browser preview; the original Electron chapters still need their remaining image/font assets and a browser-targeted build before they can run in full.

## Enable GitHub Pages

The deployment workflow is in `.github/workflows/pages.yml`. Its first run uploaded the site artifact successfully, then GitHub returned 404 because Pages is not enabled for this repository.

Enable it once in GitHub:

1. Open **Settings → Pages** for this repository.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Push a commit to `main` (or run the `Deploy static demo to GitHub Pages` workflow manually).

The workflow will publish the repository root. The user site URL is `https://qiminhepu.github.io/` after GitHub finishes deployment.
