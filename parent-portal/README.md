# Parent Portal — parent.lango.ai

Static Parent Portal on Cloudflare Pages with **hardcoded demo data** from LangoHome JSON files. No Railway backend required.

## Demo logins

| Username | Password | Shows data for |
|----------|----------|----------------|
| `demo` | `demo` | **Chan Ying** (陳盈) — from `user-profiles.json` + demo vocabulary |
| `demo-2` | `123456` | Demo learner — from `check-ins.json` |

## Data sources (LangoHome)

The build script reads these files and bundles demo API responses:

- `user-profiles.json` — child name, grade, school info
- `student-users.json` — extra login accounts
- `check-ins.json` — streak, stars, check-in status
- Handcrafted demo vocabulary, smartpen sync, game activity, AI question suggestions

Re-run after updating LangoHome data:

```bash
npm run build:demo
```

## Setup & deploy

```bash
cd parent-portal
npm install
npm run deploy
```

Then in Cloudflare Dashboard → **lango-parent** → add custom domain **`parent.lango.ai`**.

No environment variables needed for demo mode.

## Local dev

```bash
npm run dev
# → http://localhost:8789
# Login with demo / demo
```

## Updating UI

Parent HTML lives in **LangoHome** (`parent.html`, `parent-login.html`). After editing:

```bash
npm run deploy
```
