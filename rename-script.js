const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.js') || file.endsWith('.json') || file.endsWith('.md')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk(path.join(__dirname, 'src'));
let changedCount = 0;
files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    // We will do a case-insensitive replacement
    let newContent = content.replace(/Mega Foundries/gi, 'Benmosesltd');
    newContent = newContent.replace(/MegaFoundries/gi, 'Benmosesltd');
    newContent = newContent.replace(/mega-foundries/gi, 'benmosesltd');
    
    if (content !== newContent) {
        fs.writeFileSync(file, newContent, 'utf8');
        console.log(`Updated: ${file}`);
        changedCount++;
    }
});
console.log(`Total files updated: ${changedCount}`);
