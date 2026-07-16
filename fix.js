const fs = require('fs');
const path = require('path');

const renames = [
  ["WhatsApp Image 2026-05-20 at 08.40.34.jpeg", "img-scary-story-1.jpeg"],
  ["WhatsApp Image 2026-05-20 at 08.40.34 (1).jpeg", "img-aura-classic-1.jpeg"],
  ["WhatsApp Image 2026-05-20 at 08.40.59.jpeg", "img-product-0.jpeg"],
  ["WhatsApp Image 2026-05-20 at 08.41.00.jpeg", "img-scary-story-2.jpeg"],
  ["WhatsApp Image 2026-05-20 at 08.41.00 (1).jpeg", "img-scary-story-3.jpeg"],
  ["WhatsApp Image 2026-05-20 at 08.41.00 (2).jpeg", "img-he-is-risen.jpeg"],
  ["WhatsApp Image 2026-05-20 at 08.41.00 (3).jpeg", "img-i-am-just.jpeg"],
  ["WhatsApp Image 2026-05-20 at 08.41.01.jpeg", "img-push-limit-1.jpeg"],
  ["WhatsApp Image 2026-05-20 at 08.41.01 (1).jpeg", "img-push-limit-2.jpeg"],
  ["WhatsApp Image 2026-05-20 at 10.40.34.jpeg", "img-aura-classic-2.jpeg"],
  ["WhatsApp Image 2026-05-20 at 10.40.34 (1).jpeg", "img-aura-classic-3.jpeg"],
  ["WhatsApp Image 2026-05-20 at 10.40.35.jpeg", "img-aura-special.jpeg"],
  ["WhatsApp Image 2026-05-20 at 21.40.09.jpeg", "img-logo.jpeg"],
  ["WhatsApp Image 2026-05-20 at 21.40.10.jpeg", "img-logo-2.jpeg"]
];

// Copy images with clean names
renames.forEach(([oldName, newName]) => {
  try {
    fs.copyFileSync(oldName, newName);
    console.log('Copied: ' + newName);
  } catch(e) {
    console.log('Skip: ' + oldName);
  }
});

// Update index.html — replace all old names with new names
let html = fs.readFileSync('index.html', 'utf8');
renames.forEach(([oldName, newName]) => {
  html = html.split(oldName).join(newName);
});
fs.writeFileSync('index.html', html, 'utf8');
console.log('index.html updated');
console.log('DONE');
