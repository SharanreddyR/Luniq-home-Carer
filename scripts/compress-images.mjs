import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const ROOT = path.resolve('assets/images');

async function compressJpg(filePath, width = 640, height = 380, quality = 76) {
  const tmp = `${filePath}.tmp`;
  await sharp(filePath)
    .resize(width, height, { fit: 'cover' })
    .jpeg({ quality, mozjpeg: true })
    .toFile(tmp);
  fs.renameSync(tmp, filePath);
}

async function compressPng(filePath, maxWidth = 512) {
  const tmp = `${filePath}.tmp`;
  await sharp(filePath)
    .resize(maxWidth, maxWidth, { fit: 'inside', withoutEnlargement: true })
    .png({ compressionLevel: 9, quality: 80 })
    .toFile(tmp);
  fs.renameSync(tmp, filePath);
}

async function walk(dir) {
  if (!fs.existsSync(dir)) return;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(full);
      continue;
    }

    const ext = path.extname(entry.name).toLowerCase();
    if (ext === '.jpg' || ext === '.jpeg') {
      await compressJpg(full);
      const kb = Math.round(fs.statSync(full).size / 1024);
      console.log(`jpg  ${kb}KB  ${full}`);
    } else if (ext === '.png' && !entry.name.includes('icon') && !entry.name.includes('splash') && !entry.name.includes('favicon') && !entry.name.includes('android')) {
      await compressPng(full);
      const kb = Math.round(fs.statSync(full).size / 1024);
      console.log(`png  ${kb}KB  ${full}`);
    }
  }
}

await walk(ROOT);
console.log('Image compression complete.');
