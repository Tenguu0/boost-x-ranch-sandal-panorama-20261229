// Entry program for make.fun bounty boost-x-daily-20261229-2000.
// Node 22, standard library only, no network access.
// Reads POSTS.json next to this file, checks that it names 1-4 distinct
// public X posts by @Tenguu_0, and writes the checked list to
// /output/POSTS.json for the grader.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const parsed: unknown = JSON.parse(readFileSync(join(root, "POSTS.json"), "utf8"));

function extractPosts(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((item) => String(item));
  if (value !== null && typeof value === "object" && "posts" in value) {
    const posts = (value as { posts: unknown }).posts;
    if (Array.isArray(posts)) return posts.map((item) => String(item));
  }
  throw new Error("POSTS.json must be an array or an object with a posts array");
}

const posts = extractPosts(parsed);
if (posts.length < 1 || posts.length > 4) {
  throw new Error("expected between 1 and 4 posts, found " + posts.length);
}

const pattern = /^https:\/\/x\.com\/Tenguu_0\/status\/([0-9]+)$/;
const ids = new Set<string>();
for (const url of posts) {
  const found = pattern.exec(url);
  if (found === null) throw new Error("not a Tenguu_0 post address: " + url);
  if (ids.has(found[1])) throw new Error("duplicate post id: " + found[1]);
  ids.add(found[1]);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/POSTS.json", JSON.stringify({ posts }, null, 2) + "\n");
console.log("boost-x-20261229: " + posts.length + " posts checked");
for (const url of posts) console.log(url);
