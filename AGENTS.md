## Agent skills

### Issue tracker

Issues and specs live as markdown under `.scratch/`. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context layout: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Demo server

Run `make serve` to start the static server and Cloudflare tunnel in the background. Details: `tools/serve-demo.sh`.

## Asset checks

Run `make check` before sharing a URL. It verifies every local image in `index.html`. Details: `tests/check_assets.py`.
