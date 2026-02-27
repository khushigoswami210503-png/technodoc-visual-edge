const https = require('node:https');

const config = {
    serverData: {
        host: '43.225.55.146',
        port: 2083,
        username: 'wmdtest',
        token: '4OJP82QW96Q939HBXCHG5NQIWO81V041'
    },
    remoteRoot: '/home4/wmdtest/public_html',
    subdirectory: 'demo-8'
};

async function cpanelRequest(endpoint, params = {}) {
    return new Promise((resolve, reject) => {
        const query = new URLSearchParams(params).toString();
        const pathUrl = `/execute/${endpoint}?${query}`;

        const options = {
            hostname: config.serverData.host,
            port: config.serverData.port,
            path: pathUrl,
            method: 'GET',
            headers: {
                'Authorization': `cpanel ${config.serverData.username}:${config.serverData.token}`,
            },
            rejectUnauthorized: false
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', cnk => data += cnk);
            res.on('end', () => {
                try {
                    if (data.includes('HTTP error') || data.trim().startsWith('<!DOCTYPE')) {
                        console.log(`Error Response for ${endpoint}:`, data.substring(0, 150));
                        resolve({ error: true, data });
                    } else {
                        resolve(JSON.parse(data));
                    }
                } catch (e) {
                    console.error('Parse error:', e);
                    resolve({ error: true, raw: data });
                }
            });
        });
        req.end();
    });
}

async function main() {
    console.log('--- Diagnosis Start ---');

    // 1. List public_html to check for .htaccess and demo-8 folder
    console.log('\nChecking public_html...');
    const rootList = await cpanelRequest('Fileman/list_files', { dir: config.remoteRoot });
    if (rootList.data) {
        const hasHtaccess = rootList.data.some(f => f.file === '.htaccess');
        const hasDemo8 = rootList.data.some(f => f.file === config.subdirectory && f.type === 'dir');
        console.log(`Root .htaccess exists: ${hasHtaccess}`);
        console.log(`demo-8 directory exists: ${hasDemo8}`);
    } else {
        console.log('Failed to list public_html:', rootList);
    }

    // 2. List demo-8 folder
    console.log('\nChecking demo-8 content...');
    const demoPath = `${config.remoteRoot}/${config.subdirectory}`;
    const demoList = await cpanelRequest('Fileman/list_files', { dir: demoPath });
    if (demoList.data) {
        const files = demoList.data.map(f => f.file);
        console.log('Files in demo-8:', files.join(', '));
        console.log(`index.html present: ${files.includes('index.html')}`);
        console.log(`.htaccess present: ${files.includes('.htaccess')}`);
    } else {
        console.log('Failed to list demo-8:', demoList);
    }

    // 3. Try to read root .htaccess content (debug mode)
    console.log('\nAttempting to read root .htaccess...');
    const read = await cpanelRequest('Fileman/get_file_content', {
        dir: config.remoteRoot,
        file: '.htaccess'
    });

    if (read.status && read.data) {
        console.log('Read success! Content preview:');
        console.log(read.data.content.substring(0, 200));
        if (read.data.content.includes('demo-8')) {
            console.log('Exclusion found: YES');
        } else {
            console.log('Exclusion found: NO');
        }
    } else {
        console.log('Read failed.');
    }

    console.log('--- Diagnosis End ---');
}

main();
