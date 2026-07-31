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
            if (file.endsWith('.ts') || file.endsWith('.tsx')) {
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
    let original = content;

    // 1. Replace tailwind arbitrary colors like text-[#0a0a0a]
    content = content.replace(/\b(bg|text|border|ring|hover:bg|hover:text|hover:border|fill|stroke)-\[\#([0-9a-fA-F]{3,6})\]/g, (match, prefix, hex) => {
        hex = hex.toLowerCase();
        if (hex === 'cc2221' || hex === 'cc0000') return match;
        
        // Dark arbitrary colors
        if (['000', '000000', '0a0a0a', '1a1a1a', '0f0f0f', '222', '333', '111', '111111'].includes(hex)) {
            return `${prefix}-black`;
        }
        // Light arbitrary colors
        if (['fff', 'ffffff', 'f9f9f9', 'f0f0f0', 'eaeaea'].includes(hex)) {
            return `${prefix}-white`;
        }
        
        // Default to the red palette
        return `${prefix}-[#cc2221]`;
    });

    // 2. Replace standard Tailwind color classes
    content = content.replace(/\b(bg|text|border|ring|hover:bg|hover:text|hover:border|stroke|fill)-([a-z]+)-(\d{2,3})\b/g, (match, prefix, color, weightStr) => {
        const weight = parseInt(weightStr, 10);
        
        // Let's handle generic color names
        if (prefix.includes('bg')) {
            if (weight <= 100) return `${prefix}-white`;
            if (weight >= 800) return `${prefix}-black`;
            return `${prefix}-[#cc2221]`;
        }
        if (prefix.includes('text')) {
            if (weight <= 400) return `${prefix}-white`;
            if (weight >= 700) return `${prefix}-black`;
            return `${prefix}-[#CC0000]`;
        }
        if (prefix.includes('border') || prefix.includes('ring')) {
            if (weight <= 300) return `${prefix}-[#cc2221]`;
            return `${prefix}-black`;
        }
        
        // For fill/stroke
        if (weight <= 400) return `${prefix}-white`;
        if (weight >= 700) return `${prefix}-black`;
        return `${prefix}-[#cc2221]`;
    });
    
    // 3. Ensure 'black' and 'white' are kept, but if they use colors like text-gray-50 etc, it's covered above.

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        changedCount++;
    }
});

console.log(`Updated ${changedCount} files to use only the allowed colors.`);
