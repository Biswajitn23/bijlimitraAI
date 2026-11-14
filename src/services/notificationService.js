/**
 * BijliMitra-AI Notification and Reminder Service
 * Manages:
 * - Due-date alerts and prompt payment rebate deadlines
 * - High usage alerts & tariff slab limit warnings
 * - Monthly bill generated reminders
 * - Grid outage radar alerts
 */

const INITIAL_NOTIFICATIONS = [
    {
        id: 'notif_1',
        type: 'due_date',
        priority: 'urgent',
        title: 'Bill Due in 4 Days · Prompt Rebate Alert',
        message: 'Your May 2026 TPCODL bill of ₹1,248.00 is due on 22 May. Pay before 12 May to earn ₹24.96 prompt payment rebate.',
        timestamp: 'Today, 09:30 AM',
        date: new Date().toISOString(),
        read: false,
        actionType: 'pay_now',
        actionLabel: 'Pay Now (Save ₹24.96)',
        amount: '₹1,248.00',
        rebate: '₹24.96',
    },
    {
        id: 'notif_2',
        type: 'high_usage',
        priority: 'warning',
        title: 'Tariff Slab 2 Limit Approaching',
        message: 'You have consumed 240 units this billing cycle. Consumption above 400 units will be charged at higher Slab 4 (₹6.20/unit).',
        timestamp: 'Yesterday, 04:15 PM',
        date: new Date(Date.now() - 86400000).toISOString(),
        read: false,
        actionType: 'view_slabs',
        actionLabel: 'View Slab Rates',
        units: 240,
    },
    {
        id: 'notif_3',
        type: 'bill_generated',
        priority: 'info',
        title: 'May 2026 Electricity Bill Ready',
        message: 'Meter reading verified (14,548 → 14,788). 240 units recorded for billing period 01 Apr – 30 Apr 2026.',
        timestamp: '02 May 2026',
        date: '2026-05-02T10:00:00.000Z',
        read: true,
        actionType: 'view_bill',
        actionLabel: 'View Invoice',
        billId: 'bill-nov-26',
    },
    {
        id: 'notif_4',
        type: 'outage',
        priority: 'warning',
        title: 'Saheed Nagar Sub-Division Outage Radar',
        message: 'Scheduled 33kV feeder maintenance in Saheed Nagar & Satya Nagar tomorrow from 10:00 AM to 12:30 PM.',
        timestamp: '01 May 2026',
        date: '2026-05-01T15:00:00.000Z',
        read: true,
        actionType: 'view_outage',
        actionLabel: 'Outage Schedule',
    },
    {
        id: 'notif_5',
        type: 'high_usage',
        priority: 'info',
        title: 'Saturday AC Surge Detected',
        message: 'Unusual power draw of 14.2 kWh recorded on Saturday afternoon. Check AC thermostat setting.',
        timestamp: '28 Apr 2026',
        date: '2026-04-28T18:00:00.000Z',
        read: true,
        actionType: 'view_insights',
        actionLabel: 'Inspect Surge',
    },
];

class NotificationService {
    constructor() {
        this.notifications = [...INITIAL_NOTIFICATIONS];
        this.listeners = new Set();
    }

    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    notify() {
        this.listeners.forEach((fn) => fn(this.notifications));
    }

    getNotifications(type = 'all') {
        if (type === 'all') return [...this.notifications];
        return this.notifications.filter((n) => n.type === type);
    }

    getUnreadCount() {
        return this.notifications.filter((n) => !n.read).length;
    }

    markAsRead(id) {
        this.notifications = this.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
        );
        this.notify();
    }

    markAllAsRead() {
        this.notifications = this.notifications.map((n) => ({ ...n, read: true }));
        this.notify();
    }

    dismiss(id) {
        this.notifications = this.notifications.filter((n) => n.id !== id);
        this.notify();
    }

    clearAll() {
        this.notifications = [];
        this.notify();
    }

    /**
     * Create automated due date reminder
     */
    scheduleDueReminder(bill) {
        const id = `due_${Date.now()}`;
        const newNotif = {
            id,
            type: 'due_date',
            priority: 'urgent',
            title: `Payment Reminder: ${bill.month || 'Current'} Bill`,
            message: `Bill of ₹${bill.amount || '1,248.00'} is due on ${bill.dueDate || '22 May'}. Pay early to secure prompt rebate.`,
            timestamp: 'Just now',
            date: new Date().toISOString(),
            read: false,
            actionType: 'pay_now',
            actionLabel: 'Pay Now',
            amount: `₹${bill.amount}`,
        };
        this.notifications.unshift(newNotif);
        this.notify();
        return newNotif;
    }

    /**
     * Trigger high consumption warning
     */
    triggerUsageAlert(units, slabName) {
        const id = `usage_${Date.now()}`;
        const newNotif = {
            id,
            type: 'high_usage',
            priority: 'warning',
            title: `High Consumption Alert: ${units} Units`,
            message: `You have consumed ${units} units this month, putting your connection in ${slabName}.`,
            timestamp: 'Just now',
            date: new Date().toISOString(),
            read: false,
            actionType: 'view_slabs',
            actionLabel: 'Check Tariff Slabs',
            units,
        };
        this.notifications.unshift(newNotif);
        this.notify();
        return newNotif;
    }
}

export const notificationService = new NotificationService();
export default notificationService;

