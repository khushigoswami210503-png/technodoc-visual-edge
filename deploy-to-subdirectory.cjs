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

const textExtensions = ['.html', '.js', '.css', '.svg', '.json', '.txt', '.xml'];

// Helper 1: Text Upload
async function saveFileContent(dir, file, content) {
    return new Promise((resolve, reject) => {
        const postData = querystring.stringify({
            dir: dir,
            file: file,
            content: content
        });

        const options = {
            hostname: config.serverData.host,
            port: config.serverData.port,
            path: '/execute/Fileman/save_file_content',
            method: 'POST',
            headers: {
                'Authorization': `cpanel ${config.serverData.username}:${config.serverData.token}`,
                'Content-Type': 'application/x-www-form-urlencoded',
                'Content-Length': Buffer.byteLength(postData)
            },
            rejectUnauthorized: false
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', c => data += c);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    if (json.status === 0) reject(new Error(JSON.stringify(json.errors)));
                    else resolve(json);
                } catch (e) { reject(new Error(`Invalid JSON`)); }
            });
        });
        req.on('error', reject);
        req.write(postData);
        req.end();
    });
}

// Helper 2: Binary Upload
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

async function main() {
    console.log('=== FINAL DEPLOYMENT (FAULT TOLERANT) ===');

    async function deployRecursive(currentPath, relativePath = '') {
        const files = fs.readdirSync(currentPath);
        for (const file of files) {
            // Skip .htaccess from dist (handled by PHP)
            if (file === '.htaccess') continue;

            const fullPath = path.join(currentPath, file);
            const stat = fs.statSync(fullPath);
            const relativeFilePath = relativePath ? `${relativePath}/${file}` : file;

            if (stat.isDirectory()) {
                console.log(`Entering Directory: ${relativeFilePath}`);
                await deployRecursive(fullPath, relativeFilePath);
            } else {
                const ext = path.extname(file).toLowerCase();
                const isText = textExtensions.includes(ext);
                const localDirStr = relativePath ? relativePath : '';
                const remoteDir = `${config.remoteRoot}/${config.subdirectory}${localDirStr ? '/' + localDirStr : ''}`;

                process.stdout.write(`Deploying ${file}... `);

                try {
                    if (isText) {
                        const content = fs.readFileSync(fullPath, 'utf8');
                        await saveFileContent(remoteDir, file, content);
                        process.stdout.write(' [TEXT SAVED] OK\n');
                    } else {
                        await uploadFile(fullPath, remoteDir, file);
                        process.stdout.write(' [BINARY UPLOAD] OK\n');
                    }
                } catch (e) {
                    process.stdout.write(` FAIL: ${e.message}\n`);
                    // Continue anyway
                }
            }
        }
    }

    await deployRecursive(config.localDist);
    console.log('DEPLOYMENT SCRIPT ENDED.');
}

main().catch(console.error);
