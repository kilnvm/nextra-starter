# KilnVM Next.js & Nextra Starter

Template repository for embedding live Linux terminal sandboxes in Next.js and Nextra docs with [`kilnvm-react`](https://www.npmjs.com/package/kilnvm-react) and [`kilnvm-embed`](https://www.npmjs.com/package/kilnvm-embed).

## Quick Start

```bash
npm install
npm run dev
```

In Nextra MDX pages, import `KilnSandbox` and `KilnRunButton` directly or pass `buildKilnEmbedUrl(...)` to an `<iframe>`. Replace `project="demo"` in `pages/index.jsx` with your `proj_...` ID from https://kilnvm.dev/dashboard.

- Nextra Integration Guide: https://kilnvm.dev/integrations/nextra
- SDK Source & Docs: https://github.com/kilnvm/sdks
