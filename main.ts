import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const posts = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"));
console.log(JSON.stringify(posts, null, 2));
