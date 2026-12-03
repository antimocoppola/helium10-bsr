// Step 5-6-8 of the daily task in ONE command: node daily_finish.mjs <YYYY-MM-DD>
//   1. appends the day to the store (tmp/daily/<MP>.json -> database/bsr_series.json)
//   2. rebuilds dist/bsr_dashboard.html
//   3. copies it to docs/ and commits + pushes to GitHub (a failing push is reported, not fatal)
import path from "path";
import { fileURLToPath } from "url";
import { execFileSync, spawnSync } from "child_process";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const date = process.argv[2];
if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) { console.error("uso: node daily_finish.mjs YYYY-MM-DD"); process.exit(2); }
const run = (cmd, args, opts = {}) => spawnSync(cmd, args, { cwd: ROOT, encoding: "utf8", ...opts });
const show = (label, r) => { console.log(`--- ${label} (exit ${r.status})`); if (r.stdout) console.log(r.stdout.trim()); if (r.stderr) console.log(r.stderr.trim()); };

const up = run(process.execPath, [path.join("scripts", "daily_update.mjs"), date]);
show("aggiornamento serie", up);
if (up.status !== 0) process.exit(1);
show("build dashboard", run(process.execPath, [path.join("scripts", "build_bsr_charts.mjs")]));
show("copia in docs", run("bash", [path.join("scripts", "publish_docs.sh")]));
run("git", ["add", "-A"]);
show("commit", run("git", ["-c", "user.name=Antimo", "-c", "user.email=antimo.c@koalababycare.com", "commit", "-m", `BSR aggiornato al ${date}`, "-m", "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>"]));
show("push GitHub", run("git", ["push", "origin", "main"], { env: { ...process.env, GIT_TERMINAL_PROMPT: "0" } }));
