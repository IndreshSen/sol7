const fs = require('fs');
const path = require('path');

const historyDir = 'C:\\Users\\inuu\\AppData\\Roaming\\Code\\User\\History';
const folders = fs.readdirSync(historyDir);

const now = Date.now();
// 10 hours instead of 60 mins just in case of timezone mismatch
const timeLimit = 10 * 60 * 60 * 1000; 

for (const folder of folders) {
    const entriesFile = path.join(historyDir, folder, 'entries.json');
    if (!fs.existsSync(entriesFile)) continue;
    
    try {
        const data = JSON.parse(fs.readFileSync(entriesFile, 'utf8'));
        const resource = data.resource || '';
        
        if (!resource.toLowerCase().includes('sol7')) continue;
        
        let pathStr = resource;
        if (resource.startsWith('file:///')) {
            pathStr = decodeURIComponent(resource.substring(8)).replace(/\//g, '\\');
        }
        
        const entries = data.entries || [];
        if (entries.length === 0) continue;
        
        entries.sort((a, b) => b.timestamp - a.timestamp);
        
        const recentEntries = entries.filter(e => now - e.timestamp < timeLimit);
        
        if (recentEntries.length > 0) {
            console.log('File: ' + pathStr);
            console.log('  Folder: ' + folder);
            for (const e of recentEntries.slice(0, 3)) {
                console.log('  - ' + e.id + ', timestamp: ' + e.timestamp + ' (' + new Date(e.timestamp).toISOString() + ')');
            }
        }
    } catch (e) {
        // ignore
    }
}
