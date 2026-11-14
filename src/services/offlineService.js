/**
 * BijliMitra-AI Offline Support Service
 * Provides local caching and offline availability for:
 * - Previously viewed & downloaded electricity bills
 * - Extracted OCR records
 * - Monthly consumption analytics and insights
 * - Offline sync queue
 */

class OfflineService {
    constructor() {
        this.isOnline = true;
        this.cache = new Map();
        this.syncQueue = [];
        this.lastSyncedAt = new Date().toISOString();
        this.listeners = new Set();
        this.initializeDefaultCache();
    }

    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    notify() {
        this.listeners.forEach((fn) => fn({
            isOnline: this.isOnline,
            lastSyncedAt: this.lastSyncedAt,
            syncQueueLength: this.syncQueue.length,
        }));
    }

    initializeDefaultCache() {
        // Pre-populate offline cache with verified bills and metrics
        this.cache.set('offline_bills_usr_biswajit', [
            { id: 'b_off_1', month: 'May 2026', amount: '₹1,248.00', units: 240, status: 'Pending', dueDate: '22 May 2026', cached: true },
            { id: 'b_off_2', month: 'Apr 2026', amount: '₹980.00', units: 190, status: 'Paid', dueDate: '22 Apr 2026', cached: true },
            { id: 'b_off_3', month: 'Mar 2026', amount: '₹1,050.00', units: 210, status: 'Paid', dueDate: '22 Mar 2026', cached: true },
            { id: 'b_off_4', month: 'Feb 2026', amount: '₹890.00', units: 175, status: 'Paid', dueDate: '22 Feb 2026', cached: true },
        ]);

        this.cache.set('offline_insights_usr_biswajit', {
            currentMonthUnits: 240,
            currentMonthAmount: '₹1,248.00',
            dailyAverage: '7.74 kWh/day',
            ecoScore: 82,
            anomaliesCount: 3,
            cachedAt: new Date().toISOString(),
        });
    }

    /**
     * Get network connection state
     */
    getConnectionStatus() {
        return {
            isOnline: this.isOnline,
            lastSyncedAt: this.lastSyncedAt,
            cachedItemsCount: this.cache.size,
            pendingSyncs: this.syncQueue.length,
        };
    }

    /**
     * Toggle network simulation (Online <-> Offline)
     */
    setNetworkState(isOnline) {
        this.isOnline = isOnline;
        if (isOnline && this.syncQueue.length > 0) {
            this.processSyncQueue();
        }
        this.notify();
        return this.isOnline;
    }

    /**
     * Save data to offline cache
     */
    cacheData(key, data) {
        this.cache.set(key, {
            data,
            cachedAt: new Date().toISOString(),
        });
        this.lastSyncedAt = new Date().toISOString();
        this.notify();
    }

    /**
     * Retrieve cached data (fallback when offline)
     */
    getCachedData(key) {
        const item = this.cache.get(key);
        if (!item) return null;
        return item.data !== undefined ? item.data : item;
    }

    /**
     * Queue an action taken while offline to sync later
     */
    queueOfflineAction(action) {
        const queueItem = {
            id: `sync_${Date.now()}_${Math.random().toString(36).substring(7)}`,
            action,
            queuedAt: new Date().toISOString(),
        };
        this.syncQueue.push(queueItem);
        this.notify();
        return queueItem;
    }

    /**
     * Process pending offline actions when connectivity returns
     */
    processSyncQueue() {
        const count = this.syncQueue.length;
        this.syncQueue = [];
        this.lastSyncedAt = new Date().toISOString();
        this.notify();
        return count;
    }

    /**
     * Clear all cached data
     */
    clearCache() {
        this.cache.clear();
        this.syncQueue = [];
        this.initializeDefaultCache();
        this.notify();
        return true;
    }

    /**
     * Estimated cache size in KB
     */
    getCacheSizeKb() {
        let total = 0;
        this.cache.forEach((val) => {
            total += JSON.stringify(val).length;
        });
        return Math.max(12, Math.round(total / 1024));
    }
}

export const offlineService = new OfflineService();
export default offlineService;

