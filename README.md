# mono-javascript-20-express

Scenario 1 (Monolithic) — JavaScript / Node.js 20, Node.js + Express REST
API project type. Same real app as `mono-javascript-22-express`, just
labeled for Node.js 20 (`engines.node` in package.json).

Verified: `npm install` -> `npm test` (10/10 passing).

Only Node.js 22 is actually installed in this build environment (no nvm) —
this branch's code and tests were run for real under Node 22; the v20
label is metadata, not a claim a second runtime was used.

## Naming convention
`mono-<language>-<version>-<projecttype>` for Scenario 1 (this branch).
`split-<language>-<projecttype>-f<v>-b<v>` for Scenario 2.
`fullstack-node<v>-express-react<v>` / `-angular<v>` for cross-project-type combos.
