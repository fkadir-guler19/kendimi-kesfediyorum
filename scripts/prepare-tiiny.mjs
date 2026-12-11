import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const tiinyRoot = path.join(rootDir, 'tiiny-host');
const siteDir = path.join(tiinyRoot, 'site');
const zipPath = path.join(tiinyRoot, 'kendimi-kesfediyorum-tiiny.zip');

if (!fs.existsSync(distDir) || !fs.existsSync(path.join(distDir, 'index.html'))) {
  console.error('Hata: dist/index.html bulunamadi. Once "npm run build" calistirin.');
  process.exit(1);
}

// Temiz tiiny-host/site klasorunu olustur
fs.rmSync(siteDir, { recursive: true, force: true });
fs.mkdirSync(siteDir, { recursive: true });

// Yalinizca tiiny.host icin gerekli statik dosyalari kopyala (dist/src haric)
const indexHtmlPath = path.join(distDir, 'index.html');
fs.copyFileSync(indexHtmlPath, path.join(siteDir, 'index.html'));
// Statik barindirmada yanlis alt yollara karsi 404.html fallback
fs.copyFileSync(indexHtmlPath, path.join(siteDir, '404.html'));

const faviconPath = path.join(distDir, 'favicon.ico');
if (fs.existsSync(faviconPath)) {
  fs.copyFileSync(faviconPath, path.join(siteDir, 'favicon.ico'));
}

const assetsSrc = path.join(distDir, 'assets');
if (fs.existsSync(assetsSrc)) {
  fs.cpSync(assetsSrc, path.join(siteDir, 'assets'), { recursive: true, force: true });
}

// Kok dizinde index.html olacak sekilde ZIP arsivi olustur
if (fs.existsSync(zipPath)) {
  fs.rmSync(zipPath);
}

const pyScript = `
import os, zipfile, sys
site_dir = sys.argv[1]
zip_path = sys.argv[2]
with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zf:
    for root, _, files in os.walk(site_dir):
        for file in sorted(files):
            full = os.path.join(root, file)
            rel = os.path.relpath(full, site_dir)
            zf.write(full, rel)
`;

execFileSync('python3', ['-c', pyScript, siteDir, zipPath], { stdio: 'inherit' });

const zipSizeKb = Math.round((fs.statSync(zipPath).size / 1024) * 10) / 10;
console.log(`tiiny.host paketi hazir: ${zipPath} (${zipSizeKb} KB)`);
