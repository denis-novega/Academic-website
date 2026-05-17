# Publication checklist

Before pushing or deploying this project:

- [ ] Replace placeholder profile fields in `content/site.json` with intended public information only.
- [ ] Confirm every external document link is intentionally public.
- [ ] Use a long random `SITE_ADMIN_TOKEN`; never commit it.
- [ ] Keep `.env` and uploaded media out of Git.
- [ ] Do not deploy `server/__pycache__` or other generated files.
- [ ] Serve the remote publish endpoint only over HTTPS.
- [ ] Restrict `SITE_ADMIN_ALLOWED_ORIGINS` to trusted admin origins.
- [ ] Keep the public server behind a reverse proxy if using this beyond a local/portfolio demo.
