/**
 * BijliMitra-AI Core Database Engine
 * Manages persistent state for:
 * 1. User Information
 * 2. Uploaded Bills Storage
 * 3. Extracted Bill Data
 * 4. Consumption History & Analytics
 */

// Initial Seed Users
const SEED_USERS = [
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
        role: 'Domestic Consumer',
        avatar: 'BS',
        createdAt: '2025-10-15T09:00:00.000Z',
        updatedAt: '2026-05-14T08:00:00.000Z',
    },
    {
        id: 'usr_priya',
        name: 'Priya Mohanty',
        email: 'priya.mohanty@outlook.com',
        phone: '9437188204',
        consumerNumber: '10052918402',
        meterNumber: 'TPC-OD-38192',
        sanctionedLoad: '2.0 kW',
        subDivision: 'Cuttack City Division-I',
        discom: 'TP Central Odisha Distribution Ltd (TPCODL)',
        address: 'Tulasipur, Cuttack, Odisha 753008',
        tariffCategory: 'Domestic (LT-1)',
        role: 'Domestic Consumer (Solar Pro)',
        avatar: 'PM',
        createdAt: '2025-11-20T10:30:00.000Z',
        updatedAt: '2026-05-14T08:00:00.000Z',
    },
    {
        id: 'usr_rajesh',
        name: 'Rajesh Kumar Mishra',
        email: 'rajesh.mishra@odishatech.in',
        phone: '9776210933',
        consumerNumber: '20049182741',
        meterNumber: 'TPW-OD-77312',
        sanctionedLoad: '5.0 kW',
        subDivision: 'Sambalpur Commercial Division',
        discom: 'TP Western Odisha Distribution Ltd (TPWODL)',
        address: 'Ainthapali, Sambalpur, Odisha 768004',
        tariffCategory: 'Commercial / General Purpose (GPS)',
        role: 'Commercial Enterprise',
        avatar: 'RM',
        createdAt: '2025-08-12T14:15:00.000Z',
        updatedAt: '2026-05-14T08:00:00.000Z',
    },
];

// Initial Seed Uploaded Bills
const SEED_UPLOADS = [
    {
        id: 'upl_001',
        userId: 'usr_biswajit',
        consumerNumber: '10084729104',
        fileName: 'TPCODL_May_2026_Bill.jpg',
        fileUri: 'file:///data/bills/TPCODL_May_2026_Bill.jpg',
        fileSizeBytes: 1420500,
        fileType: 'image/jpeg',
        uploadedAt: '2026-05-02T10:14:22.000Z',
        uploadStatus: 'extracted',
        sha256Hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    },
    {
        id: 'upl_002',
        userId: 'usr_biswajit',
        consumerNumber: '10084729104',
        fileName: 'TPCODL_Apr_2026_Bill.pdf',
        fileUri: 'file:///data/bills/TPCODL_Apr_2026_Bill.pdf',
        fileSizeBytes: 845200,
        fileType: 'application/pdf',
        uploadedAt: '2026-04-03T11:20:10.000Z',
        uploadStatus: 'extracted',
        sha256Hash: 'a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e',
    },
];

// Initial Seed Extracted Bill Data
const SEED_EXTRACTED_BILLS = [
    {
        id: 'ext_001',
        uploadId: 'upl_001',
        userId: 'usr_biswajit',
        consumerId: '10084729104',
        consumerName: 'Biswajit Sahoo',
        provider: 'TP Central Odisha Distribution Ltd (TPCODL)',
        billingPeriod: '01 Apr 2026 – 30 Apr 2026',
        billMonth: 'May 2026',
        billIssueDate: '02 May 2026',
        dueDate: '22 May 2026',
        promptRebateDate: '12 May 2026',
        sanctionedLoad: '3.00 kW',
        connectedLoad: '3.00 kW',
        meterNumber: 'TPC-OD-94821',
        previousReading: 14548,
        currentReading: 14788,
        unitsConsumed: 240,
        amount: 1248.00,
        promptRebateAmount: 24.96,
        tariffSlab: 'LT Domestic · Slab 2',
        chargesBreakdown: {
            fixedCharge: 120.00,
            energyCharge: 1020.00,
            dutyCharge: 72.00,
            fppaCharge: 36.00,
            rebates: -24.96,
            arrears: 0.00,
            netPayable: 1248.00,
        },
        extractionConfidence: 0.984,
        isUserEdited: false,
        createdAt: '2026-05-02T10:14:35.000Z',
    },
    {
        id: 'ext_002',
        uploadId: 'upl_002',
        userId: 'usr_biswajit',
        consumerId: '10084729104',
        consumerName: 'Biswajit Sahoo',
        provider: 'TP Central Odisha Distribution Ltd (TPCODL)',
        billingPeriod: '01 Mar 2026 – 31 Mar 2026',
        billMonth: 'Apr 2026',
        billIssueDate: '02 Apr 2026',
        dueDate: '22 Apr 2026',
        promptRebateDate: '12 Apr 2026',
        sanctionedLoad: '3.00 kW',
        connectedLoad: '3.00 kW',
        meterNumber: 'TPC-OD-94821',
        previousReading: 14358,
        currentReading: 14548,
        unitsConsumed: 190,
        amount: 980.00,
        promptRebateAmount: 19.60,
        tariffSlab: 'LT Domestic · Slab 2',
        chargesBreakdown: {
            fixedCharge: 120.00,
            energyCharge: 770.00,
            dutyCharge: 60.00,
            fppaCharge: 30.00,
            rebates: -19.60,
            arrears: 0.00,
            netPayable: 980.00,
        },
        extractionConfidence: 0.978,
        isUserEdited: false,
        createdAt: '2026-04-03T11:20:25.000Z',
    },
];

// Initial Seed Consumption History
const SEED_CONSUMPTION_HISTORY = [
    // Biswajit (Domestic ~200-240 kWh)
    { id: 'c_b1', userId: 'usr_biswajit', month: 'May', year: 2026, billingCycle: '01 Apr – 30 Apr', units: 240, amount: 1248.00, dailyAverage: 8.00, effectiveRate: 5.20, status: 'Pending', paidAt: null },
    { id: 'c_b2', userId: 'usr_biswajit', month: 'Apr', year: 2026, billingCycle: '01 Mar – 31 Mar', units: 190, amount: 980.00, dailyAverage: 6.13, effectiveRate: 5.16, status: 'Paid', paidAt: '2026-04-12T14:30:00.000Z' },
    { id: 'c_b3', userId: 'usr_biswajit', month: 'Mar', year: 2026, billingCycle: '01 Feb – 28 Feb', units: 210, amount: 1050.00, dailyAverage: 7.50, effectiveRate: 5.00, status: 'Paid', paidAt: '2026-03-10T16:15:00.000Z' },
    { id: 'c_b4', userId: 'usr_biswajit', month: 'Feb', year: 2026, billingCycle: '01 Jan – 31 Jan', units: 175, amount: 890.00, dailyAverage: 5.65, effectiveRate: 5.09, status: 'Paid', paidAt: '2026-02-11T12:00:00.000Z' },
    { id: 'c_b5', userId: 'usr_biswajit', month: 'Jan', year: 2026, billingCycle: '01 Dec – 31 Dec', units: 160, amount: 820.00, dailyAverage: 5.16, effectiveRate: 5.13, status: 'Paid', paidAt: '2026-01-14T09:45:00.000Z' },
    { id: 'c_b6', userId: 'usr_biswajit', month: 'Dec', year: 2025, billingCycle: '01 Nov – 30 Nov', units: 180, amount: 910.00, dailyAverage: 6.00, effectiveRate: 5.06, status: 'Paid', paidAt: '2025-12-10T15:20:00.000Z' },

    // Priya (Solar / Energy Saver ~130-160 kWh)
    { id: 'c_p1', userId: 'usr_priya', month: 'May', year: 2026, billingCycle: '01 Apr – 30 Apr', units: 145, amount: 720.00, dailyAverage: 4.83, effectiveRate: 4.97, status: 'Paid', paidAt: '2026-05-10T11:20:00.000Z' },
    { id: 'c_p2', userId: 'usr_priya', month: 'Apr', year: 2026, billingCycle: '01 Mar – 31 Mar', units: 160, amount: 780.00, dailyAverage: 5.16, effectiveRate: 4.88, status: 'Paid', paidAt: '2026-04-11T16:00:00.000Z' },
    { id: 'c_p3', userId: 'usr_priya', month: 'Mar', year: 2026, billingCycle: '01 Feb – 28 Feb', units: 165, amount: 810.00, dailyAverage: 5.89, effectiveRate: 4.91, status: 'Paid', paidAt: '2026-03-09T10:15:00.000Z' },
    { id: 'c_p4', userId: 'usr_priya', month: 'Feb', year: 2026, billingCycle: '01 Jan – 31 Jan', units: 130, amount: 650.00, dailyAverage: 4.19, effectiveRate: 5.00, status: 'Paid', paidAt: '2026-02-10T14:40:00.000Z' },

    // Rajesh (Commercial Enterprise ~400-520 kWh)
    { id: 'c_r1', userId: 'usr_rajesh', month: 'May', year: 2026, billingCycle: '01 Apr – 30 Apr', units: 520, amount: 3840.00, dailyAverage: 17.33, effectiveRate: 7.38, status: 'Pending', paidAt: null },
    { id: 'c_r2', userId: 'usr_rajesh', month: 'Apr', year: 2026, billingCycle: '01 Mar – 31 Mar', units: 430, amount: 3150.00, dailyAverage: 13.87, effectiveRate: 7.33, status: 'Paid', paidAt: '2026-04-10T17:30:00.000Z' },
    { id: 'c_r3', userId: 'usr_rajesh', month: 'Mar', year: 2026, billingCycle: '01 Feb – 28 Feb', units: 410, amount: 2980.00, dailyAverage: 14.64, effectiveRate: 7.27, status: 'Paid', paidAt: '2026-03-12T13:20:00.000Z' },
];

class BijliDatabase {
    constructor() {
        this.users = [...SEED_USERS];
        this.uploads = [...SEED_UPLOADS];
        this.extractedBills = [...SEED_EXTRACTED_BILLS];
        this.consumptionHistory = [...SEED_CONSUMPTION_HISTORY];
        this.listeners = new Set();
    }

    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    notify() {
        this.listeners.forEach((cb) => {
            try {
                cb();
            } catch (e) {
                console.error('DB Listener Error:', e);
            }
        });
    }

    // ==========================================
    // 1. USER INFORMATION REPOSITORY
    // ==========================================

    getUsers() {
        return [...this.users];
    }

    getUserById(id) {
        return this.users.find((u) => u.id === id) || null;
    }

    getUserByConsumerNumber(consumerNo) {
        return (
            this.users.find(
                (u) => u.consumerNumber && u.consumerNumber.trim() === String(consumerNo).trim()
            ) || null
        );
    }

    saveUser(userData) {
        const id = userData.id || `usr_${Date.now().toString(36)}`;
        const timestamp = new Date().toISOString();
        const newUser = {
            ...userData,
            id,
            createdAt: userData.createdAt || timestamp,
            updatedAt: timestamp,
        };

        const existingIdx = this.users.findIndex((u) => u.id === id);
        if (existingIdx >= 0) {
            this.users[existingIdx] = newUser;
        } else {
            this.users.push(newUser);
        }

        this.notify();
        return newUser;
    }

    updateUser(id, updates) {
        const user = this.getUserById(id);
        if (!user) return null;

        const updated = {
            ...user,
            ...updates,
            updatedAt: new Date().toISOString(),
        };

        this.users = this.users.map((u) => (u.id === id ? updated : u));
        this.notify();
        return updated;
    }

    // ==========================================
    // 2. UPLOADED BILLS REPOSITORY
    // ==========================================

    getUploadedBills(userId) {
        if (!userId) return [...this.uploads];
        return this.uploads.filter((up) => up.userId === userId);
    }

    getUploadById(id) {
        return this.uploads.find((up) => up.id === id) || null;
    }

    saveUploadedBill(billFile) {
        const id = billFile.id || `upl_${Date.now().toString(36)}_${Math.floor(Math.random() * 1000)}`;
        const record = {
            id,
            userId: billFile.userId || 'usr_biswajit',
            consumerNumber: billFile.consumerNumber || '10084729104',
            fileName: billFile.fileName || `Bill_${new Date().toISOString().slice(0, 10)}.jpg`,
            fileUri: billFile.uri || billFile.fileUri || '',
            fileSizeBytes: billFile.fileSize || billFile.fileSizeBytes || 1024 * 500,
            fileType: billFile.mimeType || billFile.fileType || 'image/jpeg',
            uploadedAt: new Date().toISOString(),
            uploadStatus: billFile.uploadStatus || 'uploaded',
            sha256Hash: billFile.sha256Hash || `hash_${Date.now().toString(16)}`,
        };

        this.uploads.unshift(record);
        this.notify();
        return record;
    }

    updateUploadStatus(uploadId, status) {
        const record = this.getUploadById(uploadId);
        if (record) {
            record.uploadStatus = status;
            this.notify();
        }
        return record;
    }

    deleteUploadedBill(uploadId) {
        this.uploads = this.uploads.filter((u) => u.id !== uploadId);
        this.extractedBills = this.extractedBills.filter((e) => e.uploadId !== uploadId);
        this.notify();
        return true;
    }

    // ==========================================
    // 3. EXTRACTED BILL DATA REPOSITORY
    // ==========================================

    getExtractedBills(userId) {
        if (!userId) return [...this.extractedBills];
        return this.extractedBills.filter((eb) => eb.userId === userId);
    }

    getExtractedBillById(id) {
        return this.extractedBills.find((eb) => eb.id === id) || null;
    }

    getExtractedBillByUploadId(uploadId) {
        return this.extractedBills.find((eb) => eb.uploadId === uploadId) || null;
    }

    saveExtractedBill(extractedData) {
        const id = extractedData.id || `ext_${Date.now().toString(36)}_${Math.floor(Math.random() * 1000)}`;
        const record = {
            id,
            uploadId: extractedData.uploadId || null,
            userId: extractedData.userId || 'usr_biswajit',
            consumerId: extractedData.consumerId || extractedData.consumerNumber || '10084729104',
            consumerName: extractedData.consumerName || 'Biswajit Sahoo',
            provider: extractedData.provider || 'TP Central Odisha Distribution Ltd (TPCODL)',
            billingPeriod: extractedData.billingPeriod || 'Current Cycle',
            billMonth: extractedData.billMonth || new Date().toLocaleString('default', { month: 'short', year: 'numeric' }),
            billIssueDate: extractedData.billIssueDate || new Date().toISOString().slice(0, 10),
            dueDate: extractedData.dueDate || '20 days from issue',
            promptRebateDate: extractedData.promptRebateDate || '10 days from issue',
            sanctionedLoad: extractedData.sanctionedLoad || '3.00 kW',
            connectedLoad: extractedData.connectedLoad || '3.00 kW',
            meterNumber: extractedData.meterNumber || 'TPC-OD-94821',
            previousReading: Number(extractedData.previousReading) || 0,
            currentReading: Number(extractedData.currentReading) || 0,
            unitsConsumed: Number(extractedData.unitsConsumed) || 0,
            amount: Number(extractedData.amount) || 0,
            promptRebateAmount: Number(extractedData.promptRebateAmount) || 0,
            tariffSlab: extractedData.tariffSlab || 'LT Domestic',
            chargesBreakdown: extractedData.chargesBreakdown || {
                fixedCharge: 120.00,
                energyCharge: 800.00,
                dutyCharge: 60.00,
                fppaCharge: 30.00,
                rebates: 0.00,
                arrears: 0.00,
                netPayable: Number(extractedData.amount) || 0,
            },
            extractionConfidence: extractedData.extractionConfidence || 0.95,
            isUserEdited: !!extractedData.isUserEdited,
            createdAt: new Date().toISOString(),
        };

        const existingIdx = this.extractedBills.findIndex((eb) => eb.id === id);
        if (existingIdx >= 0) {
            this.extractedBills[existingIdx] = record;
        } else {
            this.extractedBills.unshift(record);
        }

        // Also automatically record in consumption history
        this.addConsumptionFromBill(record);

        this.notify();
        return record;
    }

    updateExtractedBill(id, updates) {
        const item = this.getExtractedBillById(id);
        if (!item) return null;

        const updated = {
            ...item,
            ...updates,
            isUserEdited: true,
            updatedAt: new Date().toISOString(),
        };

        this.extractedBills = this.extractedBills.map((eb) => (eb.id === id ? updated : eb));
        this.notify();
        return updated;
    }

    // ==========================================
    // 4. CONSUMPTION HISTORY REPOSITORY
    // ==========================================

    getConsumptionHistory(userId, limit = 12) {
        const list = userId
            ? this.consumptionHistory.filter((c) => c.userId === userId)
            : [...this.consumptionHistory];

        return list.slice(0, limit);
    }

    addConsumptionFromBill(bill) {
        const monthParts = (bill.billMonth || '').split(' ');
        const month = monthParts[0] || 'May';
        const year = parseInt(monthParts[1], 10) || new Date().getFullYear();

        const units = Number(bill.unitsConsumed) || 0;
        const amount = Number(bill.amount) || 0;
        const dailyAverage = units > 0 ? parseFloat((units / 30).toFixed(2)) : 0;
        const effectiveRate = units > 0 ? parseFloat((amount / units).toFixed(2)) : 0;

        const existing = this.consumptionHistory.find(
            (c) => c.userId === bill.userId && c.month === month && c.year === year
        );

        if (existing) {
            existing.units = units;
            existing.amount = amount;
            existing.dailyAverage = dailyAverage;
            existing.effectiveRate = effectiveRate;
            existing.billingCycle = bill.billingPeriod;
        } else {
            this.consumptionHistory.unshift({
                id: `c_${Date.now().toString(36)}`,
                userId: bill.userId,
                month,
                year,
                billingCycle: bill.billingPeriod,
                units,
                amount,
                dailyAverage,
                effectiveRate,
                status: 'Pending',
                paidAt: null,
            });
        }
    }

    getConsumptionAnalytics(userId) {
        const history = this.getConsumptionHistory(userId, 6);
        if (!history || history.length === 0) {
            return {
                totalUnits: 0,
                totalAmount: 0,
                averageMonthlyUnits: 0,
                highestMonth: null,
                lowestMonth: null,
                consumptionTrend: 'stable',
            };
        }

        const totalUnits = history.reduce((sum, h) => sum + h.units, 0);
        const totalAmount = history.reduce((sum, h) => sum + h.amount, 0);
        const avgUnits = Math.round(totalUnits / history.length);

        const sortedByUnits = [...history].sort((a, b) => b.units - a.units);
        const highestMonth = sortedByUnits[0];
        const lowestMonth = sortedByUnits[sortedByUnits.length - 1];

        const trend =
            history.length >= 2
                ? history[0].units > history[1].units
                    ? 'increasing'
                    : 'decreasing'
                : 'stable';

        return {
            totalUnits,
            totalAmount,
            averageMonthlyUnits: avgUnits,
            highestMonth: { month: `${highestMonth.month} ${highestMonth.year}`, units: highestMonth.units },
            lowestMonth: { month: `${lowestMonth.month} ${lowestMonth.year}`, units: lowestMonth.units },
            consumptionTrend: trend,
        };
    }

    // Export raw JSON snapshot for backup / cloud sync
    exportDatabaseSnapshot() {
        return {
            exportedAt: new Date().toISOString(),
            version: '1.0.0',
            tables: {
                users: this.users,
                uploadedBills: this.uploads,
                extractedBills: this.extractedBills,
                consumptionHistory: this.consumptionHistory,
            },
        };
    }
}

// Singleton database instance
export const database = new BijliDatabase();
export default database;

