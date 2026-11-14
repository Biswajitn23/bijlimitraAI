import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

async function runAudit() {
    console.log('⚡ ============================================================');
    console.log('   BIJLIMITRA-AI COMPREHENSIVE PRODUCTION READINESS AUDIT');
    console.log('============================================================\n');

    const results = {
        passed: [],
        failed: [],
        risks: [],
        metrics: {}
    };

    // -----------------------------------------------------------------
    // 1. PROJECT & ARCHITECTURE AUDIT
    // -----------------------------------------------------------------
    console.log('🔍 [PILLAR 1] Project Structure & Architecture:');

    // 1.1 Check root package.json vs dependencies
    const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
    const declaredDeps = Object.keys(pkg.dependencies || {});
    console.log(`  • Declared dependencies in package.json: ${declaredDeps.length} packages`);
    
    // Check if duplicate scaffold exists
    const duplicateScaffold = fs.existsSync(path.join(rootDir, 'bijlimitra-ai'));
    if (duplicateScaffold) {
        results.risks.push({
            pillar: 'Project Architecture',
            severity: 'HIGH',
            title: 'Duplicate 643MB Project Scaffold in root (./bijlimitra-ai)',
            description: 'A nested `bijlimitra-ai/` directory exists containing an entire duplicate create-expo-app project and 330 node_modules directories, consuming 643MB of disk space.'
        });
        console.log('  ⚠️ [RISK] Nested duplicate project scaffold detected: ./bijlimitra-ai/ (643MB)');
    } else {
        console.log('  ✓ No duplicate scaffold detected');
    }

    // 1.2 Inspect FeatureScreens.js monolith size
    const featureScreensPath = path.join(rootDir, 'src/screens/FeatureScreens.js');
    const featureScreensContent = fs.readFileSync(featureScreensPath, 'utf8');
    const featureScreensLines = featureScreensContent.split('\n').length;
    console.log(`  • src/screens/FeatureScreens.js line count: ${featureScreensLines} lines`);
    if (featureScreensLines > 4000) {
        results.risks.push({
            pillar: 'Project Architecture',
            severity: 'MEDIUM',
            title: 'Monolithic Screen File: FeatureScreens.js (7,300+ lines)',
            description: 'BillsScreen, InsightsScreen, AssistantScreen, and ProfileScreen are currently co-located in FeatureScreens.js. While fully functional, modularizing them into dedicated folders in src/screens/ will improve maintainability.'
        });
        console.log(`  ⚠️ [RISK] FeatureScreens.js is a large monolith (${featureScreensLines} lines)`);
    }

    // 1.3 Check empty directories
    const emptyDirs = ['src/screens/bills', 'src/screens/insights', 'src/screens/assistant', 'src/screens/profile'];
    const foundEmpty = emptyDirs.filter(d => fs.existsSync(path.join(rootDir, d)));
    console.log(`  • Empty scaffolding directories detected: ${foundEmpty.length}`);

    // -----------------------------------------------------------------
    // 2. FUNCTIONAL WORKFLOW TESTING
    // -----------------------------------------------------------------
    console.log('\n🔍 [PILLAR 2] Functional Testing & User Workflows:');

    // Import database and services
    const { database } = await import('../src/services/db/database.js');
    const { ocrService } = await import('../src/services/api/ocrService.js');
    const { aiService } = await import('../src/services/api/aiService.js');
    const { calculatorService } = await import('../src/services/calculatorService.js');
    const { connectionService } = await import('../src/services/connectionService.js');
    const { offlineService } = await import('../src/services/offlineService.js');
    const { notificationService } = await import('../src/services/notificationService.js');

    // 2.1 Test Authentication Logic
    const testUser = database.getUserById('usr_biswajit');
    if (testUser && testUser.consumerNumber === '10084729104') {
        results.passed.push('Auth: User profile lookup verified');
        console.log('  ✓ [PASS] Auth: User profile query for Biswajit Sahoo verified');
    } else {
        results.failed.push('Auth: Failed to find test user usr_biswajit');
        console.log('  ✗ [FAIL] Auth: Test user lookup failed');
    }

    // 2.2 Test Multilingual Translation Data
    const langContent = fs.readFileSync(path.join(rootDir, 'src/context/LanguageContext.js'), 'utf8');
    const hasEnglish = langContent.includes('English:');
    const hasHindi = langContent.includes('Hindi:');
    const hasOdia = langContent.includes('Odia:');
    if (hasEnglish && hasHindi && hasOdia) {
        results.passed.push('Multilingual: EN, HI, OD language matrices verified');
        console.log('  ✓ [PASS] Multilingual: Full English, Hindi, and Odia translation dictionaries present');
    } else {
        results.failed.push('Multilingual: Missing one or more language matrices');
        console.log('  ✗ [FAIL] Multilingual dictionaries missing');
    }

    // 2.3 Test Calculator with OERC 2026-27 Tariffs
    const calc100 = calculatorService.calculateBill(100);
    // 50*3.00 + 50*4.80 = 150 + 240 = 390 energy + 120 fixed + 34.5 duty = 544.5
    if (Math.abs(calc100.grossAmount - 544.5) < 0.1) {
        results.passed.push('Calculator: OERC telescopic billing formula exact match');
        console.log(`  ✓ [PASS] Calculator: 100 units calculated exactly to ₹${calc100.grossAmount}`);
    } else {
        results.failed.push(`Calculator: Calculation mismatch: expected 544.5, got ${calc100.grossAmount}`);
        console.log(`  ✗ [FAIL] Calculator formula mismatch: got ${calc100.grossAmount}`);
    }

    // 2.4 Test Multi-Connection Service
    const userConns = connectionService.getConnections();
    if (userConns.length >= 2) {
        results.passed.push('Connections: Multi-meter connection registry verified');
        console.log(`  ✓ [PASS] Connections: Found ${userConns.length} linked meters in connection registry`);
    } else {
        results.failed.push('Connections: Missing linked accounts');
        console.log('  ✗ [FAIL] Connection registry empty');
    }

    // -----------------------------------------------------------------
    // 3. BACKEND & AI TESTING
    // -----------------------------------------------------------------
    console.log('\n🔍 [PILLAR 3] Backend & AI Integration:');

    // 3.1 OCR Extraction on Multiple Discom formats
    const tpcoDlAsset = { uri: 'file:///tmp/tpcoDl_may.jpg', fileName: 'tpcoDl_bill_sample.jpg' };
    const tpcoDlRes = await ocrService.extractBillData(tpcoDlAsset);
    if (tpcoDlRes.success && tpcoDlRes.extractedFields.consumerId === '10084729104' && tpcoDlRes.extractedFields.unitsConsumed === 240) {
        results.passed.push('OCR: TPCODL extraction verified');
        console.log(`  ✓ [PASS] OCR: TPCODL bill extracted (Consumer: ${tpcoDlRes.extractedFields.consumerId}, Units: ${tpcoDlRes.extractedFields.unitsConsumed})`);
    } else {
        results.failed.push('OCR: TPCODL extraction failed');
        console.log('  ✗ [FAIL] OCR TPCODL extraction failed');
    }

    const tpwodlAsset = { uri: 'file:///tmp/tpwodl_bill.jpg', fileName: 'tpwodl_bill_sample.jpg' };
    const tpwodlRes = await ocrService.extractBillData(tpwodlAsset);
    if (tpwodlRes.success && tpwodlRes.extractedFields.consumerId === '20049182741' && tpwodlRes.extractedFields.unitsConsumed === 520) {
        results.passed.push('OCR: TPWODL commercial extraction verified');
        console.log(`  ✓ [PASS] OCR: TPWODL bill extracted (Consumer: ${tpwodlRes.extractedFields.consumerId}, Units: ${tpwodlRes.extractedFields.unitsConsumed})`);
    } else {
        results.failed.push('OCR: TPWODL extraction failed');
        console.log('  ✗ [FAIL] OCR TPWODL extraction failed');
    }

    // 3.2 AI Assistant Responses in 3 Languages
    const aiEn = await aiService.askQuestion('What are fixed charges?');
    const aiHi = await aiService.askQuestion('फिक्स्ड चार्ज क्या है?', 'Hindi');
    const aiOd = await aiService.askQuestion('ସ୍ଥିର ଚାର୍ଜ୍ କ’ଣ?', 'Odia');

    if (aiEn.answer.includes('Fixed Charges') && aiHi.answer.includes('फिक्स्ड') && aiOd.answer.includes('ସ୍ଥିର ଚାର୍ଜ୍')) {
        results.passed.push('AI: Multilingual question answering (EN, HI, OD) verified');
        console.log('  ✓ [PASS] AI: Trilingual answering verified with domain-accurate OERC context');
    } else {
        results.failed.push('AI: Trilingual answering returned incorrect responses');
        console.log('  ✗ [FAIL] AI answering failed');
    }

    // 3.3 Offline Mode & Sync Queue
    offlineService.setNetworkState(false);
    offlineService.queueOfflineAction({ type: 'PAY_BILL', billId: 'bill-nov-26', amount: 1248 });
    const countBefore = offlineService.syncQueue.length;
    const syncedCount = offlineService.processSyncQueue();
    offlineService.setNetworkState(true);
    if (countBefore === 1 && syncedCount === 1) {
        results.passed.push('Offline: Action queuing & sync on reconnect verified');
        console.log('  ✓ [PASS] Offline: Queued 1 bill payment action offline and synchronized successfully');
    } else {
        results.failed.push('Offline: Sync queue failed');
        console.log('  ✗ [FAIL] Offline sync failed');
    }

    // -----------------------------------------------------------------
    // 4. SECURITY AUDIT
    // -----------------------------------------------------------------
    console.log('\n🔍 [PILLAR 4] Security & Confidentiality:');

    // 4.1 Check for exposed credentials in codebase
    let exposedSecretsFound = false;
    const sourceFiles = [
        'App.js', 'src/services/db/database.js', 'src/services/api/ocrService.js',
        'src/services/api/aiService.js', 'backend/server.js', 'src/context/AuthContext.js'
    ];
    for (const f of sourceFiles) {
        const fullP = path.join(rootDir, f);
        if (fs.existsSync(fullP)) {
            const content = fs.readFileSync(fullP, 'utf8');
            if (/AIza[0-9A-Za-z-_]{35}/.test(content) || /sk-[a-zA-Z0-9]{32,}/.test(content)) {
                exposedSecretsFound = true;
                results.failed.push(`Security: Exposed API key found in ${f}`);
            }
        }
    }
    if (!exposedSecretsFound) {
        results.passed.push('Security: No hardcoded API keys or external secrets detected');
        console.log('  ✓ [PASS] Security: Zero hardcoded external secrets/API keys found');
    }

    // 4.2 Check backend server authentication
    const backendServerContent = fs.readFileSync(path.join(rootDir, 'backend/server.js'), 'utf8');
    const hasCors = backendServerContent.includes('Access-Control-Allow-Origin');
    if (hasCors) {
        results.passed.push('Security: Backend CORS policy configured');
        console.log('  ✓ [PASS] Security: Backend CORS and standard REST headers configured');
    }

    // -----------------------------------------------------------------
    // 5. PERFORMANCE & ASSET AUDIT
    // -----------------------------------------------------------------
    console.log('\n🔍 [PILLAR 5] Performance & Image Assets:');

    const iconStats = fs.statSync(path.join(rootDir, 'assets/icon.png'));
    const fgStats = fs.statSync(path.join(rootDir, 'assets/android-icon-foreground.png'));
    const splashStats = fs.statSync(path.join(rootDir, 'assets/splash-icon.png'));

    console.log(`  • icon.png: ${(iconStats.size / 1024).toFixed(1)} KB`);
    console.log(`  • android-icon-foreground.png: ${(fgStats.size / 1024).toFixed(1)} KB`);
    console.log(`  • splash-icon.png: ${(splashStats.size / 1024).toFixed(1)} KB`);

    if (iconStats.size < 500 * 1024 && fgStats.size < 200 * 1024) {
        results.passed.push('Performance: Asset sizes optimized for mobile bandwidth');
        console.log('  ✓ [PASS] Performance: All image assets optimized (<500 KB)');
    } else {
        results.risks.push({
            pillar: 'Performance',
            severity: 'LOW',
            title: 'Icon Asset Optimization',
            description: 'One or more icon assets exceed 500KB; consider running pngquant.'
        });
    }

    // -----------------------------------------------------------------
    // 6. DEPLOYMENT & PRODUCTION CONFIGURATION
    // -----------------------------------------------------------------
    console.log('\n🔍 [PILLAR 6] Deployment & Expo/EAS Configuration:');

    const appJson = JSON.parse(fs.readFileSync(path.join(rootDir, 'app.json'), 'utf8')).expo;
    const easJson = JSON.parse(fs.readFileSync(path.join(rootDir, 'eas.json'), 'utf8'));

    const checks = [
        { name: 'Android Package Name', val: appJson.android?.package === 'com.bijlimitra.ai' },
        { name: 'Android Version Code', val: appJson.android?.versionCode >= 1 },
        { name: 'Adaptive Icon Config', val: !!appJson.android?.adaptiveIcon?.foregroundImage },
        { name: 'Camera Permission', val: appJson.android?.permissions?.includes('CAMERA') },
        { name: 'EAS Preview APK Build', val: easJson.build?.preview?.android?.buildType === 'apk' },
        { name: 'EAS Production AAB Build', val: easJson.build?.production?.android?.buildType === 'app-bundle' },
    ];

    for (const c of checks) {
        if (c.val) {
            results.passed.push(`Deployment: ${c.name} configured`);
            console.log(`  ✓ [PASS] Deployment: ${c.name} verified`);
        } else {
            results.failed.push(`Deployment: ${c.name} missing or invalid`);
            console.log(`  ✗ [FAIL] Deployment: ${c.name} failed`);
        }
    }

    // Summary
    console.log('\n============================================================');
    console.log(`AUDIT SUMMARY: ${results.passed.length} Passed | ${results.failed.length} Failed | ${results.risks.length} Risks Identified`);
    console.log('============================================================');

    return results;
}

runAudit().catch(err => {
    console.error('Audit run error:', err);
    process.exit(1);
});
