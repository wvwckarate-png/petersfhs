import { register } from "node:module";
// Lets the scripts import the site's files the way the site does: without ".js" on the end, and .json files as they are.
register("data:text/javascript," + encodeURIComponent(`
const json = (r) => (r.url.endsWith(".json") ? { ...r, importAttributes: { type: "json" } } : r);
export async function resolve(spec, ctx, next){ try { return json(await next(spec, ctx)); } catch(e){ if(e.code==="ERR_MODULE_NOT_FOUND" && (spec.startsWith(".")||spec.startsWith("/"))) return next(spec+".js", ctx); throw e; } }
`), import.meta.url);
