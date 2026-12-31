# Setup and testing

## Get the latest code
```bash
git switch main && git pull
npm ci
npx playwright install chromium
```
Needs Node 22+.

## Test
| Command | What you should see |
| --- | --- |
| `npm run verify` | `lint ok` and a `PASS` line for every check |
| `npx skills add . --list` | `Found 16 skills` |
| `open receipts/shots` | Five rendered screenshots (macOS) |

`npm run verify` rewrites the screenshots and results. Run `git restore receipts` to discard that.

## Try it with an agent
In an empty folder: `npx skills add alton47/threejs-skills`, then ask your agent for a Three.js scene with bloom. Run it and check the browser console for warnings.

## Change something
Branch from `main`, edit, run `npm run verify`, push, open a PR, wait for the `verify` check, merge.

## When three.js ships a release
The `watch-three` workflow opens an issue every Monday if a new version is out. Bump `three` in `package.json`, run `npm install`, run `npm run verify`, fix what fails, open a PR.
