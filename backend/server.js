/**
 * BijliMitra-AI Standalone Backend Server
 * Zero-dependency Node.js HTTP REST API Server
 * 
 * Endpoints:
 * - GET  /api/health
 * - GET  /api/users
 * - GET  /api/users/:id
 * - POST /api/users
 * - POST /api/bills/upload
 * - GET  /api/bills/uploads/:userId
 * - POST /api/bills/extract
 * - GET  /api/bills/extracted/:userId
 * - PUT  /api/bills/extracted/:id
 * - GET  /api/consumption/:userId
 * - POST /api/ai/ask
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'data', 'bijli_database.json');

// Initialize database file if not present
function loadDatabase() {
    try {
        if (fs.existsSync(DB_FILE)) {
            return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
        }
    } catch (e) {
        console.error('Error reading DB file, reinitializing:', e.message);
    }

    const initial = {
        users: [
            {
                id: 'usr_biswajit',
                name: 'Biswajit Sahoo',
                email: 'biswajit.sahoo@gmail.com',
                phone: '9861054321',
                consumerNumber: '10084729104',
                meterNumber: 'TPC-OD-94821',
                sanctionedLoad: '3.0 kW',
                subDivision: 'Bhubaneswar Central-II',
                discom: 'TP Central Odisha Distribution Ltd (TPCODL)',
                address: 'Plot 42, Saheed Nagar, Bhubaneswar, Odisha 751007',
                tariffCategory: 'Domestic (LT-1)',
            },
        ],
        uploadedBills: [
            {
                id: 'upl_001',
                userId: 'usr_biswajit',
                consumerNumber: '10084729104',
                fileName: 'TPCODL_May_2026.jpg',
                uploadedAt: new Date().toISOString(),
                uploadStatus: 'extracted',
            },
        ],
        extractedBills: [
            {
                id: 'ext_001',
                userId: 'usr_biswajit',
                consumerId: '10084729104',
                consumerName: 'Biswajit Sahoo',
                provider: 'TP Central Odisha Distribution Ltd (TPCODL)',
                billingPeriod: '01 Apr 2026 – 30 Apr 2026',
                unitsConsumed: 240,
                amount: 1248.00,
                dueDate: '22 May 2026',
                promptRebateDate: '12 May 2026',
                confidence: 0.984,
            },
        ],
        consumptionHistory: [
            { id: 'c_1', userId: 'usr_biswajit', month: 'May', year: 2026, units: 240, amount: 1248.00, status: 'Pending' },
            { id: 'c_2', userId: 'usr_biswajit', month: 'Apr', year: 2026, units: 190, amount: 980.00, status: 'Paid' },
            { id: 'c_3', userId: 'usr_biswajit', month: 'Mar', year: 2026, units: 210, amount: 1050.00, status: 'Paid' },
        ],
    };

    saveDatabase(initial);
    return initial;
}

function saveDatabase(data) {
    try {
        const dir = path.dirname(DB_FILE);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
    } catch (e) {
        console.error('Error saving DB file:', e.message);
    }
}

let db = loadDatabase();

function sendJson(res, statusCode, payload) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    });
    res.end(JSON.stringify(payload));
}

function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', (chunk) => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (err) {
                reject(err);
            }
        });
        req.on('error', reject);
    });
}

const server = http.createServer(async (req, res) => {
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        });
        return res.end();
    }

    const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = parsedUrl.pathname;
    const method = req.method;

    try {
        // Health Check
        if (pathname === '/api/health' && method === 'GET') {
            return sendJson(res, 200, {
                status: 'ok',
                service: 'BijliMitra-AI Backend Engine',
                version: '1.0.0',
                database: {
                    usersCount: db.users.length,
                    uploadsCount: db.uploadedBills.length,
                    extractedCount: db.extractedBills.length,
                    historyCount: db.consumptionHistory.length,
                },
                timestamp: new Date().toISOString(),
            });
        }

        // 1. Users
        if (pathname === '/api/users' && method === 'GET') {
            return sendJson(res, 200, { success: true, users: db.users });
        }

        if (pathname === '/api/users' && method === 'POST') {
            const body = await parseBody(req);
            const newUser = {
                id: body.id || `usr_${Date.now().toString(36)}`,
                ...body,
                createdAt: new Date().toISOString(),
            };
            db.users.push(newUser);
            saveDatabase(db);
            return sendJson(res, 201, { success: true, user: newUser });
        }

        if (pathname.startsWith('/api/users/') && method === 'GET') {
            const userId = pathname.split('/')[3];
            const user = db.users.find((u) => u.id === userId);
            if (!user) return sendJson(res, 404, { error: 'User not found' });
            return sendJson(res, 200, { success: true, user });
        }

        // 2. Bill Uploads
        if (pathname === '/api/bills/upload' && method === 'POST') {
            const body = await parseBody(req);
            const uploadRecord = {
                id: `upl_${Date.now().toString(36)}`,
                userId: body.userId || 'usr_biswajit',
                consumerNumber: body.consumerNumber || '10084729104',
                fileName: body.fileName || 'Electricity_Bill.jpg',
                fileUri: body.fileUri || '',
                fileSizeBytes: body.fileSizeBytes || 1024 * 600,
                fileType: body.fileType || 'image/jpeg',
                uploadedAt: new Date().toISOString(),
                uploadStatus: 'uploaded',
            };
            db.uploadedBills.unshift(uploadRecord);
            saveDatabase(db);
            return sendJson(res, 201, { success: true, upload: uploadRecord });
        }

        if (pathname.startsWith('/api/bills/uploads/') && method === 'GET') {
            const userId = pathname.split('/')[4];
            const list = db.uploadedBills.filter((u) => u.userId === userId);
            return sendJson(res, 200, { success: true, uploads: list });
        }

        // 3. Extracted Bills
        if (pathname === '/api/bills/extract' && method === 'POST') {
            const body = await parseBody(req);
            const extracted = {
                id: `ext_${Date.now().toString(36)}`,
                uploadId: body.uploadId || null,
                userId: body.userId || 'usr_biswajit',
                consumerId: body.consumerId || '10084729104',
                consumerName: body.consumerName || 'Biswajit Sahoo',
                provider: body.provider || 'TP Central Odisha Distribution Ltd (TPCODL)',
                billingPeriod: body.billingPeriod || '01 Apr 2026 – 30 Apr 2026',
                unitsConsumed: Number(body.unitsConsumed) || 240,
                amount: Number(body.amount) || 1248.00,
                dueDate: body.dueDate || '22 May 2026',
                promptRebateDate: body.promptRebateDate || '12 May 2026',
                confidence: body.confidence || 0.98,
                createdAt: new Date().toISOString(),
            };
            db.extractedBills.unshift(extracted);

            // Maintain consumption history
            db.consumptionHistory.unshift({
                id: `c_${Date.now().toString(36)}`,
                userId: extracted.userId,
                month: 'May',
                year: 2026,
                units: extracted.unitsConsumed,
                amount: extracted.amount,
                status: 'Pending',
            });

            saveDatabase(db);
            return sendJson(res, 201, { success: true, extractedBill: extracted });
        }

        if (pathname.startsWith('/api/bills/extracted/') && method === 'GET') {
            const userId = pathname.split('/')[4];
            const list = db.extractedBills.filter((e) => e.userId === userId);
            return sendJson(res, 200, { success: true, extractedBills: list });
        }

        // 4. Consumption History
        if (pathname.startsWith('/api/consumption/') && method === 'GET') {
            const userId = pathname.split('/')[3];
            const history = db.consumptionHistory.filter((c) => c.userId === userId);
            return sendJson(res, 200, { success: true, consumptionHistory: history });
        }

        // 5. AI Service Endpoint
        if (pathname === '/api/ai/ask' && method === 'POST') {
            const body = await parseBody(req);
            const { question = '', language = 'English' } = body;
            const qLower = question.toLowerCase();

            let answer = `Electricity consultation for: "${question}". TPCODL tariffs follow OERC regulations.`;
            if (qLower.includes('slab')) {
                answer = language === 'Odia'
                    ? 'OERC ଘରୋଇ ଟାରିଫ୍: ୦-୫୦ (₹୩.୦୦), ୫୧-୨୦୦ (₹୪.୮୦), ୨୦୧-୪୦୦ (₹୫.୮୦), ୪୦୦ ରୁ ଉର୍ଦ୍ଧ୍ଵ (₹୬.୨୦/ୟୁନିଟ୍)।'
                    : 'OERC Domestic Slabs: 0-50 (₹3.00), 51-200 (₹4.80), 201-400 (₹5.80), Above 400 (₹6.20/unit).';
            }

            return sendJson(res, 200, {
                success: true,
                answer,
                language,
                model: 'Gemini 2.5 Flash / BijliBrain',
                timestamp: new Date().toISOString(),
            });
        }

        // 404 Not Found
        return sendJson(res, 404, { error: `Route ${method} ${pathname} not found.` });
    } catch (err) {
        console.error('Server error:', err);
        return sendJson(res, 500, { error: 'Internal Server Error', details: err.message });
    }
});

if (require.main === module) {
    server.listen(PORT, () => {
        console.log(`⚡ BijliMitra Backend Server listening on http://localhost:${PORT}`);
    });
}

module.exports = server;

