/**
 * Safe Static Build Script for Netlify Auto-Deploy
 * Copies ONLY public frontend assets into dist/ so backend/, apps-script/,
 * tests/, scripts/, and internal audit reports are NEVER publicly hosted.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    // Skip empty/corrupt placeholder assets or backup files
    if (stat.size < 64 && /\.(jpg|jpeg|png)$/i.test(src)) return;
    if (/\.bak/i.test(src)) return;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function build() {
  // 1. Ensure pos-bundle.js is cleanly compiled from modular security & feature sources
  execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'build-bundle.js')], { stdio: 'inherit' });

  // 2. Recreate clean dist/ directory
  if (fs.existsSync(DIST)) {
    fs.rmSync(DIST, { recursive: true, force: true });
  }
  fs.mkdirSync(DIST, { recursive: true });

  // 3. Copy strictly allowlisted public frontend files
  fs.copyFileSync(path.join(ROOT, 'index.html'), path.join(DIST, 'index.html'));
  copyRecursive(path.join(ROOT, 'css'), path.join(DIST, 'css'));
  fs.mkdirSync(path.join(DIST, 'js'), { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'js', 'pos-bundle.js'), path.join(DIST, 'js', 'pos-bundle.js'));
  if (fs.existsSync(path.join(ROOT, 'assets'))) {
    copyRecursive(path.join(ROOT, 'assets'), path.join(DIST, 'assets'));
  }

  // 4. Verify dist/ contains zero sensitive files
  const entries = fs.readdirSync(DIST);
  const allowedTop = new Set(['index.html', 'css', 'js', 'assets']);
  for (const e of entries) {
    if (!allowedTop.has(e)) {
      throw new Error(`Unexpected non-public entry in dist/: ${e}`);
    }
  }

  console.log(`[build-netlify] Clean static publish folder ready at ${DIST}`);
  console.log(`[build-netlify] Top-level entries: ${entries.join(', ')}`);
}

build();
