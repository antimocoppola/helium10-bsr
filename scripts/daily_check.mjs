// Step 0 of the daily task: exit code 0 + "GIA_FATTO" when today's data is already in the store (>150 series), exit 1 otherwise.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const s = JSON.parse(fs.readFileSync(path.join(ROOT, "database", "bsr_series.json"), "utf8")).series;
const d = new Date();
const t = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const n = Object.values(s).filter((x) => x[t] != null).length;
console.log(n > 150 ? `GIA_FATTO ${t} (${n} serie hanno gia' il dato di oggi)` : `DA_FARE ${t} (solo ${n} serie con dato di oggi)`);
process.exit(n > 150 ? 0 : 1);
