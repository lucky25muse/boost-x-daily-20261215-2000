// boost-x-daily-20261215-2000 — manifest forwarder.
//
// What actually earns points this round lives on X, not in this file:
// four quote posts from @lucky25muse, each one quoting a separate post
// from the @makefunai pool. POSTS.json, sitting next to this program,
// is simply the list of those four quote-post URLs.
//
// The runner expects that list in its output directory, so this program
// does the smallest honest thing: load POSTS.json from the entry mount,
// sanity-check the list, and copy the file across unchanged. Nothing
// here talks to the network, samples randomness, or reads the time, so
// the result is byte-for-byte the same on every run.
//
// Try it locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const MANIFEST_NAME = 'POSTS.json';
const X_PREFIX = 'https://x.com/';
// A bare profile or timeline URL under x.com would pass the prefix check
// yet name no post at all, so require the /<handle>/status/<id> shape.
const POST_URL = /^https:\/\/x\.com\/[^/]+\/status\/\d+$/;

/**
 * Parse POSTS.json and return its post URLs.
 *
 * The checks are deliberately strict: a manifest that is empty, holds
 * a non-URL entry, or repeats a post would be a silent zero at scoring
 * time, so it is better to fail here with a clear message.
 */
function loadPosts(manifestPath: string): string[] {
  let document: unknown;
  try {
    document = JSON.parse(readFileSync(manifestPath, 'utf8'));
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`could not read ${manifestPath}: ${reason}`);
  }

  const posts = (document as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length === 0) {
    throw new Error(`${manifestPath} needs a non-empty "posts" array`);
  }

  const unique = new Set<string>();
  for (const entry of posts) {
    if (typeof entry !== 'string' || !entry.startsWith(X_PREFIX) || !POST_URL.test(entry)) {
      throw new Error(`post entries must look like ${X_PREFIX}<handle>/status/<id>: ${String(entry)}`);
    }
    if (unique.has(entry)) {
      throw new Error(`post listed twice in ${manifestPath}: ${entry}`);
    }
    unique.add(entry);
  }
  return posts as string[];
}

function main(): void {
  const entryDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const source = join(entryDir, MANIFEST_NAME);

  const posts = loadPosts(source);

  // A fresh runner may hand us an output path that does not exist yet.
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, join(outputDir, MANIFEST_NAME));
  console.log(`copied ${MANIFEST_NAME} (${posts.length} posts) to ${outputDir}`);
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
