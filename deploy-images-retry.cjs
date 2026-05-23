const fs = require('node:fs');
const path = require('node:path');
const https = require('node:https');
const querystring = require('node:querystring');

// Configuration
const config = {
    subdirectory: 'technodoc/demo/1',
    serverData: {
        host: '43.225.55.146',
        port: 2083,
        username: 'wmdtest',
        token: '4OJP82QW96Q939HBXCHG5NQIWO81V041'
    },
    localDist: './dist',
    remoteRoot: '/home4/wmdtest/public_html'
};

// Failed images that need retry
const failedFiles = [
    'about_mission_vision_abstract.png',
    'contact_hero_it_support.png',
    'faq_hero_3d_abstract.png',
    'service_infrastructure_server_room.png',
    'service_security_cyber_shield.png',
    'technodoc_logo_final.jpg',
    'testimonials_hero_collaboration.png'
];

// Binary Upload with retry
async function uploadFile(localPath, remoteDir, filename) {
    return new Promise((resolve, reject) => {
        const boundary = '----WebKitFormBoundaryDeployFix' + Math.random().toString(36).substring(2);
        const fileContent = fs.readFileSync(localPath);

        const header = `--${boundary}\r\n` +
            `Content-Disposition: form-data; name="dir"\r\n\r\n${remoteDir}\r\n` +
            `--${boundary}\r\n` +
            `Content-Disposition: form-data; name="file-1"; filename="${filename}"\r\n` +
            `Content-Type: application/octet-stream\r\n\r\n`;
        const footer = `\r\n--${boundary}--\r\n`;

        const payload = Buffer.concat([
            Buffer.from(header, 'utf8'),
            fileContent,
            Buffer.from(footer, 'utf8')
        ]);

        const options = {
            hostname: config.serverData.host,
            port: config.serverData.port,
            path: '/execute/Fileman/upload_files',
            method: 'POST',
            headers: {
                'Authorization': `cpanel ${config.serverData.username}:${config.serverData.token}`,
                'Content-Type': `multipart/form-data; boundary=${boundary}`,
                'Content-Length': payload.length
            },
            rejectUnauthorized: false,
            timeout: 30000
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', c => data += c);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    if (json.status === 0) reject(new Error(JSON.stringify(json.errors)));
                    else resolve(json);
                } catch (e) { reject(new Error(`JSON Err`)); }
            });
        });
        req.on('error', reject);
        req.write(payload);
        req.end();
    });
}

async function retry(filePath, retries = 3) {
    for (let i = 1; i <= retries; i++) {
        try {
            await uploadFile(filePath.full, filePath.remoteDir, filePath.name);
            return true;
        } catch (e) {
            console.log(`  Attempt ${i}/${retries}: ${e.message.substring(0, 50)}...`);
            if (i < retries) {
                await new Promise(r => setTimeout(r, 1000 * i)); // wait before retry
            }
        }
    }
    return false;
}

async function main() {
    console.log('=== IMAGE RETRY DEPLOYMENT ===\n');

    let success = 0;
    let failed = 0;

    for (const filename of failedFiles) {
        const fullPath = path.join(config.localDist, filename);
        const remoteDir = `${config.remoteRoot}/${config.subdirectory}`;

        if (!fs.existsSync(fullPath)) {
            console.log(`${filename}: SKIPPED (file not found)`);
            continue;
        }

        console.log(`Retrying ${filename}...`);
        const fileInfo = {
            full: fullPath,
            name: filename,
            remoteDir: remoteDir
        };

        const result = await retry(fileInfo, 3);
        if (result) {
            console.log(`  ✓ OK\n`);
            success++;
        } else {
            console.log(`  ✗ FAILED after 3 attempts\n`);
            failed++;
        }
    }

    console.log(`\n=== SUMMARY ===`);
    console.log(`Success: ${success}/${failedFiles.length}`);
    console.log(`Failed: ${failed}/${failedFiles.length}`);
}

main().catch(console.error);
