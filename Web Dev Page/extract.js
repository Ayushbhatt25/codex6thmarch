const fs = require('fs');
const html = fs.readFileSync('page.html', 'utf8');
const regex = /<img[^>]+src=["']([^"']+)["']/gi;
let match;
const urls = new Set();
while ((match = regex.exec(html)) !== null) {
    urls.add(match[1]);
}
fs.writeFileSync('images.json', JSON.stringify([...urls], null, 2));
console.log("Done extracting " + urls.size + " images.");
