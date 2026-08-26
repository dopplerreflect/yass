// const fs = require('fs');
// const path = require('path');

import  fs  from 'fs'
import path from 'path';

import { createdAt } from './createdAt.js';

// Loop through each directory and timestamp
for (const [folder, timestamp] of Object.entries(createdAt)) {
    const filePath = path.join(folder, '+page.svelte');

    // Check if the file exists
    if (!fs.existsSync(filePath)) {
        console.log(`Skipping: ${filePath} not found`);
        continue;
    }

    // Read file, substitute text, and write back
    let content = fs.readFileSync(filePath, 'utf8');
    
    const pattern = /(export\s+const\s+metadata\s*=\s*\{)/;
    const replacement = `$1\n  createdAt: "${timestamp}",`;
    
    content = content.replace(pattern, replacement);
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated: ${filePath}`);
}
