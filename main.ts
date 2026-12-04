// A news-image-daily entry (Node 22, standard library only): its image
// is the entry.png beside this file, and the program copies it to
// /output/entry.png. Before copying it checks the gate's limits itself —
// at most 1 MiB, at most 1024 by 1024 pixels — by reading the PNG header
// (bytes 16-23 hold the width and height, big-endian) and the file size.
import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const src = join(here, 'entry.png');
const bytes = statSync(src).size;
const header = readFileSync(src);
const width = header.readUInt32BE(16);
const height = header.readUInt32BE(20);
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes, over 1 MiB`);
if (width > 1024 || height > 1024) console.error(`entry.png is ${width}x${height}, over 1024x1024`);

mkdirSync(out, { recursive: true });
copyFileSync(src, join(out, 'entry.png'));
console.log(`entry.png copied (${bytes} bytes, ${width}x${height})`);
