import { createReader } from "@keystatic/core/reader";
import cfgMod from "../keystatic.config";
const config = ((cfgMod as any).default ?? cfgMod) as typeof cfgMod;
const r = createReader(process.cwd(), config);
let n = 0;
// every collection in the config, so new ones are validated automatically
for (const c of Object.keys(config.collections!) as (keyof typeof config.collections)[]) {
  const col = (r.collections as any)[c];
  for (const slug of await col.list()) { await col.readOrThrow(slug, { resolveLinkedFiles: true }); n++; }
}
for (const s of Object.keys(config.singletons!) as (keyof typeof config.singletons)[]) { await (r.singletons as any)[s].readOrThrow(); n++; }
console.log("entries parsed OK:", n);
