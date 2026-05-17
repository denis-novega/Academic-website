# Personal Site Static Admin

A lightweight personal website with a local admin interface for editing structured content and publishing it into static JSON files. The site is built with plain HTML/CSS/JavaScript and a small Python server that supports local publishing, media uploads, and content versioning.

## What this project demonstrates

* Static public pages generated from a structured `content/site.json` model.
* A local admin surface for editing profile, pages, research entries, projects, and content blocks.
* Publish flow that writes `content/site.json`, `content/version.json`, and `content.js`.
* Media upload endpoint for images, MP4 videos, and a small allowlist of downloadable files.
* Separation between the public site and the local admin UI.
* No database dependency and no external framework runtime.

## Local usage

```bash
npm run local
```

The local runner starts two servers with a shared one-time admin token:

* Public site: `http://127.0.0.1:8000`
* Local admin: `http://127.0.0.1:3001`

The token is printed in the terminal for the current local session. In the admin Settings panel, leave **Site URL** empty for local shared-file mode and paste the printed token into **Publish token**.

You can also provide your own token:

```bash
SITE\_ADMIN\_TOKEN="replace-with-a-long-random-token" npm run local
```

## Separate public/admin mode

Public site:

```bash
SITE\_ADMIN\_TOKEN="replace-with-a-long-random-token" npm run site
```

Local admin:

```bash
SITE\_ADMIN\_TOKEN="replace-with-a-long-random-token" npm run admin
```

When publishing to a remote server, set the same `SITE\_ADMIN\_TOKEN` on the server and in the local admin Settings panel. For browser-based publishing, configure `SITE\_ADMIN\_ALLOWED\_ORIGINS` to the exact admin origin.

## Environment variables

See `.env.example` for the supported runtime settings.

