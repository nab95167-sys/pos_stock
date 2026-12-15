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
    // Skip empty/corrupt placeholder assets, backup files, env files, and source maps
    if (stat.size < 64 && /\.(jpg|jpeg|png)$/i.test(src)) return;
    if (/\.bak/i.test(src)) return;
    if (/\.map$/i.test(src)) return;
    if (/(^|[\\/])\.env/i.test(src)) return;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    if (/\.(js|css)$/i.test(src)) {
      // Strip any sourceMappingURL directive from production bundles/stylesheets
      const clean = fs.readFileSync(src, 'utf8')
        .replace(/\/\/[#@]\s*sourceMappingURL=.*$/gm, '')
        .replace(/\/\*[#@]\s*sourceMappingURL=[\s\S]*?\*\//gm, '');
      fs.writeFileSync(dest, clean, 'utf8');
    } else {
      fs.copyFileSync(src, dest);
    }
  }
}

function assertNoSourceMapsOrSecrets(dir) {
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const st = fs.statSync(full);
    if (st.isDirectory()) {
      assertNoSourceMapsOrSecrets(full);
    } else {
      if (/\.map$/i.test(entry)) {
        throw new Error(`Source map file must NOT be deployed in dist/: ${full}`);
      }
      if (/(^|\.)env(\.|$)/i.test(entry)) {
        throw new Error(`Environment file must NOT be deployed in dist/: ${full}`);
      }
    }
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
  copyRecursive(path.join(ROOT, 'js', 'pos-bundle.js'), path.join(DIST, 'js', 'pos-bundle.js'));
  if (fs.existsSync(path.join(ROOT, 'assets'))) {
    copyRecursive(path.join(ROOT, 'assets'), path.join(DIST, 'assets'));
  }

  // 4. Verify dist/ contains zero sensitive files or source maps
  const entries = fs.readdirSync(DIST);
  const allowedTop = new Set(['index.html', 'css', 'js', 'assets']);
  for (const e of entries) {
    if (!allowedTop.has(e)) {
      throw new Error(`Unexpected non-public entry in dist/: ${e}`);
    }
  }
  assertNoSourceMapsOrSecrets(DIST);

  console.log(`[build-netlify] Clean static publish folder ready at ${DIST}`);
  console.log(`[build-netlify] Top-level entries: ${entries.join(', ')}`);
}

build();
