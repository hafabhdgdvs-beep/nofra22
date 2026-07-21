# Luxe Apparel Studio — Before & After

This private comparison repository keeps the original Lovable storefront and the enhanced experience together:

- `legacy/` — untouched source snapshot from before the redesign.
- Repository root — enhanced application.

## Run the enhanced app

```bash
npm install
npm run dev
```

## Run the original app

```bash
cd legacy
npm install
npm run dev -- --port 8081
```

Environment variables are intentionally excluded from Git. Copy the required local `.env` values into each app when testing integrations.

See [`BEFORE_AFTER.md`](./BEFORE_AFTER.md) for the implementation report.
