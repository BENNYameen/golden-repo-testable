# fullstack-node22-express-react22

Full-stack scenario — Node.js + Express backend, React frontend, both at
Node.js 22 (same-version pair). Two real, independently-buildable
projects — not fixtures sitting beside them.

## Layout

- `backend/` — real Express API (`storefront-api`). `src/services/pricing.js`
  and `src/routes/orders.js` are genuine order-pricing logic, written to
  give each tool a real, non-synthetic target (see `backend/quality/`).
  Verified: `npm ci` → `npm test` (10/10 passing) → all 13 JavaScript
  tools this repo has actually run against the real code.
- `frontend/` — real React app (`storefront-web`), built with Vite.
  `src/pricing.js` mirrors the backend's pricing rule for optimistic
  display; `AdminProductList.jsx` genuinely duplicates `ProductList.jsx`.
  Verified: `npm ci` → `npm test` (8/8 passing) → `vite build` (real
  production bundle) → all 13 JavaScript tools actually run.

**All 26 tool invocations (13 backend + 13 frontend) were genuinely
executed in this session** — see `<module>/quality/<tool>/README.md` for
each one's real command and real result.

## Naming convention

`fullstack-node<backend-v>-express-react<frontend-v>` (this branch, and
15 more like it for the full Node×React version cross product).
`fullstack-node<backend-v>-express-angular<frontend-v>` for the Node×Angular
set (8 branches).

## Known substitution

`nyc` does not instrument native ESM (`"type": "module"`, required by
Vite) — a bare `nyc mocha ...` run in `frontend/` genuinely reported 0%
coverage across every file despite passing tests. Used `c8` instead
(nyc's V8-native, ESM-compatible sibling) for both `nyc` and `diff-cover`
entries in `frontend/quality/`. `backend/` is CommonJS and nyc works
there natively — no substitution needed on that side.
