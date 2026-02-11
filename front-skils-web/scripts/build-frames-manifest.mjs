import { readdirSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const framesDir = join(__dirname, '../public/frames');
const manifestPath = join(framesDir, 'manifest.json');

// Supported extensions
const validExtensions = ['.png', '.jpg', '.jpeg', '.webp'];

// Read directory and filter image files
const files = readdirSync(framesDir)
  .filter(file => {
    const ext = file.toLowerCase().slice(file.lastIndexOf('.'));
    return validExtensions.includes(ext);
  });

// Sort by number in filename (extract digits and sort numerically)
const sorted = files.sort((a, b) => {
  const numA = parseInt(a.match(/\d+/g)?.pop() || '0', 10);
  const numB = parseInt(b.match(/\d+/g)?.pop() || '0', 10);
  if (numA !== numB) return numA - numB;
  return a.localeCompare(b);
});

// Create array of paths relative to public
const framePaths = sorted.map(file => `/frames/${file}`);

// Write manifest
writeFileSync(manifestPath, JSON.stringify(framePaths, null, 2));

console.log(`✅ Generated manifest.json with ${framePaths.length} frames`);
