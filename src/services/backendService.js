/**
 * BijliMitra-AI Unified Backend Service
 * Central bridge connecting:
 * - Local & Cloud Database (Users, Uploads, Extracted Bills, Consumption History)
 * - OCR Service (Computer Vision & Bill Parsing)
 * - AI Service (DeepMind/Gemini Multilingual Intelligence & Auditing)
 */

import database from './db/database.js';
import ocrService from './api/ocrService.js';
import aiService from './api/aiService.js';

export class BackendService {
    constructor() {
        this.db = database;
        this.ocr = ocrService;
        this.ai = aiService;
    }

    // ==========================================
    // 1. USER INFORMATION REPOSITORY
    // ==========================================

    async saveUser(userData) {
        return this.db.saveUser(userData);
    }

    async getUser(userId) {
        return this.db.getUserById(userId);
    }

    async getUserByConsumer(consumerNumber) {
        return this.db.getUserByConsumerNumber(consumerNumber);
    }

    async updateUserProfile(userId, updates) {
        return this.db.updateUser(userId, updates);
    }

    // ==========================================
    // 2. BILL UPLOAD & OCR EXTRACTION PIPELINE
    // ==========================================

    /**
     * Complete pipeline:
     * 1. Persists uploaded bill metadata in DB.
     * 2. Runs OCR analysis and field extraction.
     * 3. Stores extracted structured bill data.
     * 4. Updates monthly consumption history automatically.
     */
    async processBillUpload(fileAsset, userId = 'usr_biswajit') {
        // Step 1: Save upload record in DB
        const user = this.db.getUserById(userId) || {};
        const uploadRecord = this.db.saveUploadedBill({
            userId,
            consumerNumber: user.consumerNumber || '10084729104',
            fileName: fileAsset.fileName || `Bill_${Date.now()}.jpg`,
            uri: fileAsset.uri,
            fileSize: fileAsset.fileSize || 1024 * 750,
            mimeType: fileAsset.mimeType || 'image/jpeg',
            uploadStatus: 'processing',
        });

        // Step 2: Run OCR Service
        const ocrResult = await this.ocr.extractBillData(fileAsset, {
            userContext: user,
        });

        if (!ocrResult.success) {
            this.db.updateUploadStatus(uploadRecord.id, 'failed');
            throw new Error('OCR extraction failed to parse electricity bill.');
        }

        // Step 3: Save extracted bill data
        const extractedBill = this.db.saveExtractedBill({
            ...ocrResult.extractedFields,
            uploadId: uploadRecord.id,
            userId,
            extractionConfidence: ocrResult.confidence.overall,
        });

        // Step 4: Mark upload completed
        this.db.updateUploadStatus(uploadRecord.id, 'extracted');

        return {
            success: true,
            uploadRecord,
            extractedBill,
            ocrConfidence: ocrResult.confidence,
            rawTextSnippet: ocrResult.rawTextSnippet,
        };
    }

    async getUploadedBills(userId) {
        return this.db.getUploadedBills(userId);
    }

    async deleteUploadedBill(uploadId) {
        return this.db.deleteUploadedBill(uploadId);
    }

    // ==========================================
    // 3. EXTRACTED BILL DATA REPOSITORY
    // ==========================================

    async getExtractedBills(userId) {
        return this.db.getExtractedBills(userId);
    }

    async getExtractedBillById(id) {
        return this.db.getExtractedBillById(id);
    }

    async saveEditedExtractedBill(id, editedFields) {
        return this.db.updateExtractedBill(id, editedFields);
    }

    // ==========================================
    // 4. CONSUMPTION HISTORY & ANALYTICS
    // ==========================================

    async getConsumptionHistory(userId, limit = 12) {
        return this.db.getConsumptionHistory(userId, limit);
    }

    async getConsumptionAnalytics(userId) {
        return this.db.getConsumptionAnalytics(userId);
    }

    // ==========================================
    // 5. AI INTELLIGENCE SERVICES
    // ==========================================

    async askAI(question, language = 'English', userContext = {}) {
        return this.ai.askQuestion(question, language, userContext);
    }

    async runDiscrepancyAudit(currentBill, previousBill) {
        return this.ai.analyzeDiscrepancies(currentBill, previousBill);
    }

    getTariffSlabs() {
        return this.ai.getTariffSlabs();
    }

    // Database state snapshot
    getDatabaseSnapshot() {
        return this.db.exportDatabaseSnapshot();
    }
}

export const backendService = new BackendService();
export default backendService;
