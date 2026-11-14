import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    Modal,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    TextInput,
    Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import notificationService from '../services/notificationService';
import calculatorService, { TARIFF_CATEGORIES } from '../services/calculatorService';
import connectionService from '../services/connectionService';
import offlineService from '../services/offlineService';
import { useTheme } from '../context/ThemeContext';

// ==========================================
// 1. NOTIFICATIONS & REMINDERS MODAL (FEATURE 12)
// ==========================================
export function NotificationsModal({ visible, onClose, onPayAction, initialFilter = 'all' }) {
    const { colors: themeColors, isDark } = useTheme();
    const [filter, setFilter] = useState(initialFilter);
    const [notifications, setNotifications] = useState(notificationService.getNotifications(initialFilter));

    useEffect(() => {
        setNotifications(notificationService.getNotifications(filter));
        const unsubscribe = notificationService.subscribe(() => {
            setNotifications(notificationService.getNotifications(filter));
        });
        return unsubscribe;
    }, [filter, visible]);

    const filters = [
        { id: 'all', label: 'All Alerts' },
        { id: 'due_date', label: 'Due & Rebates' },
        { id: 'high_usage', label: 'High Usage' },
        { id: 'outage', label: 'Outages' },
    ];

    const handleAction = (item) => {
        notificationService.markAsRead(item.id);
        if (item.actionType === 'pay_now' && onPayAction) {
            onClose();
            onPayAction(item);
        } else {
            Alert.alert(item.title, item.message);
        }
    };

    return (
        <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
            <View style={modalStyles.overlay}>
                <View style={[modalStyles.sheet, { backgroundColor: isDark ? '#111827' : '#FFFFFF', borderColor: isDark ? 'rgba(56, 189, 248, 0.3)' : '#E2E8F0', borderTopWidth: isDark ? 1.5 : 0 }]}>
                    {/* Header */}
                    <View style={modalStyles.headerRow}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                            <View style={modalStyles.badgeIcon}>
                                <Ionicons name="notifications" size={18} color={colors.primary} />
                            </View>
                            <View>
                                <Text style={[modalStyles.sheetTitle, isDark && { color: '#F8FAFC' }]}>Notifications & Reminders</Text>
                                <Text style={modalStyles.sheetSubtitle}>Due dates, high usage & outage radar</Text>
                            </View>
                        </View>
                        <TouchableOpacity onPress={onClose} style={modalStyles.closeBtn}>
                            <Ionicons name="close" size={20} color="#1E293B" />
                        </TouchableOpacity>
                    </View>

                    {/* Filter Pills */}
                    <View style={modalStyles.filterRow}>
                        {filters.map((f) => (
                            <TouchableOpacity
                                key={f.id}
                                style={[modalStyles.filterPill, filter === f.id && modalStyles.filterPillActive]}
                                onPress={() => setFilter(f.id)}
                            >
                                <Text style={[modalStyles.filterPillText, filter === f.id && modalStyles.filterPillTextActive]}>
                                    {f.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* List */}
                    <ScrollView style={{ maxHeight: 420 }} showsVerticalScrollIndicator={false}>
                        {notifications.length === 0 ? (
                            <View style={modalStyles.emptyState}>
                                <Ionicons name="checkmark-circle-outline" size={42} color="#16A34A" />
                                <Text style={modalStyles.emptyTitle}>All Caught Up!</Text>
                                <Text style={modalStyles.emptySubtitle}>No pending alerts in this category.</Text>
                            </View>
                        ) : (
                            notifications.map((item) => (
                                <View
                                    key={item.id}
                                    style={[
                                        modalStyles.notifCard,
                                        !item.read && modalStyles.notifCardUnread,
                                    ]}
                                >
                                    <View style={modalStyles.notifTop}>
                                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
                                            <Ionicons
                                                name={
                                                    item.type === 'due_date'
                                                        ? 'alarm-outline'
                                                        : item.type === 'high_usage'
                                                        ? 'trending-up-outline'
                                                        : item.type === 'outage'
                                                        ? 'flash-off-outline'
                                                        : 'receipt-outline'
                                                }
                                                size={16}
                                                color={item.priority === 'urgent' ? '#DC2626' : colors.primary}
                                            />
                                            <Text style={modalStyles.notifTitle} numberOfLines={1}>
                                                {item.title}
                                            </Text>
                                        </View>
                                        <Text style={modalStyles.notifTime}>{item.timestamp}</Text>
                                    </View>

                                    <Text style={modalStyles.notifMsg}>{item.message}</Text>

                                    <View style={modalStyles.notifActionsRow}>
                                        <TouchableOpacity
                                            style={[
                                                modalStyles.actionBtn,
                                                item.priority === 'urgent' && { backgroundColor: '#DC2626' },
                                            ]}
                                            onPress={() => handleAction(item)}
                                        >
                                            <Text style={modalStyles.actionBtnText}>{item.actionLabel}</Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            style={modalStyles.dismissBtn}
                                            onPress={() => notificationService.dismiss(item.id)}
                                        >
                                            <Text style={modalStyles.dismissBtnText}>Dismiss</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            ))
                        )}
                    </ScrollView>

                    {/* Footer */}
                    <View style={modalStyles.footerRow}>
                        <TouchableOpacity onPress={() => notificationService.markAllAsRead()}>
                            <Text style={modalStyles.footerActionText}>Mark All Read</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => notificationService.clearAll()}>
                            <Text style={[modalStyles.footerActionText, { color: '#DC2626' }]}>Clear All</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

// ==========================================
// 2. ELECTRICITY COST CALCULATOR MODAL (FEATURE 13)
// ==========================================
export function CalculatorModal({ visible, onClose }) {
    const { colors: themeColors, isDark } = useTheme();
    const [unitsStr, setUnitsStr] = useState('240');
    const [categoryId, setCategoryId] = useState('DOMESTIC');
    const [loadStr, setLoadStr] = useState('3.0');
    const [solarStr, setSolarStr] = useState('0');

    const units = Math.max(0, parseInt(unitsStr, 10) || 0);
    const loadKw = Math.max(1, parseFloat(loadStr) || 3.0);
    const solarUnits = Math.max(0, parseInt(solarStr, 10) || 0);

    const result = calculatorService.calculateBill(units, {
        categoryId,
        sanctionedLoadKw: loadKw,
        solarExportUnits: solarUnits,
    });

    const whatIf = calculatorService.simulateSavings(units, Math.max(0, units - 30), {
        categoryId,
        sanctionedLoadKw: loadKw,
    });

    return (
        <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
            <View style={modalStyles.overlay}>
                <View style={[modalStyles.sheet, { maxHeight: '90%', backgroundColor: isDark ? '#111827' : '#FFFFFF', borderColor: isDark ? 'rgba(56, 189, 248, 0.3)' : '#E2E8F0', borderTopWidth: isDark ? 1.5 : 0 }]}>
                    {/* Header */}
                    <View style={modalStyles.headerRow}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                            <View style={[modalStyles.badgeIcon, { backgroundColor: '#FEF3C7' }]}>
                                <Ionicons name="calculator" size={18} color="#D97706" />
                            </View>
                            <View>
                                <Text style={[modalStyles.sheetTitle, isDark && { color: '#F8FAFC' }]}>Electricity Cost Calculator</Text>
                                <Text style={modalStyles.sheetSubtitle}>OERC Retail Tariff Simulator (2026-27)</Text>
                            </View>
                        </View>
                        <TouchableOpacity onPress={onClose} style={modalStyles.closeBtn}>
                            <Ionicons name="close" size={20} color="#1E293B" />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        {/* Tariff Category Selector */}
                        <Text style={calcStyles.label}>Tariff Category</Text>
                        <View style={calcStyles.chipRow}>
                            {Object.values(TARIFF_CATEGORIES).map((cat) => (
                                <TouchableOpacity
                                    key={cat.id}
                                    style={[calcStyles.catChip, categoryId === cat.id && calcStyles.catChipActive]}
                                    onPress={() => setCategoryId(cat.id)}
                                >
                                    <Text style={[calcStyles.catChipText, categoryId === cat.id && calcStyles.catChipTextActive]}>
                                        {cat.name.split(' ')[0]}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Input Row: Units & Sanctioned Load */}
                        <View style={calcStyles.inputsGrid}>
                            <View style={{ flex: 1 }}>
                                <Text style={calcStyles.label}>Units Consumed (kWh)</Text>
                                <View style={calcStyles.inputWrap}>
                                    <Ionicons name="flash-outline" size={16} color={colors.primary} />
                                    <TextInput
                                        style={calcStyles.input}
                                        value={unitsStr}
                                        onChangeText={setUnitsStr}
                                        keyboardType="number-pad"
                                    />
                                </View>
                            </View>

                            <View style={{ flex: 1 }}>
                                <Text style={calcStyles.label}>Sanctioned Load (kW)</Text>
                                <View style={calcStyles.inputWrap}>
                                    <Ionicons name="speedometer-outline" size={16} color="#D97706" />
                                    <TextInput
                                        style={calcStyles.input}
                                        value={loadStr}
                                        onChangeText={setLoadStr}
                                        keyboardType="decimal-pad"
                                    />
                                </View>
                            </View>
                        </View>

                        {/* Solar Offset Input */}
                        <View style={{ marginTop: 8 }}>
                            <Text style={calcStyles.label}>Rooftop Solar Export Offset (Units)</Text>
                            <View style={calcStyles.inputWrap}>
                                <Ionicons name="sunny-outline" size={16} color="#16A34A" />
                                <TextInput
                                    style={calcStyles.input}
                                    value={solarStr}
                                    onChangeText={setSolarStr}
                                    keyboardType="number-pad"
                                    placeholder="0"
                                />
                            </View>
                        </View>

                        {/* Quick Unit Presets */}
                        <View style={calcStyles.presetsRow}>
                            {[100, 180, 240, 320, 450].map((p) => (
                                <TouchableOpacity
                                    key={p}
                                    style={[calcStyles.presetBtn, units === p && calcStyles.presetBtnActive]}
                                    onPress={() => setUnitsStr(String(p))}
                                >
                                    <Text style={[calcStyles.presetText, units === p && calcStyles.presetTextActive]}>
                                        {p} U
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* RESULT CARD */}
                        <View style={calcStyles.resultCard}>
                            <Text style={calcStyles.resultEyebrow}>ESTIMATED MONTHLY BILL</Text>
                            <Text style={calcStyles.resultAmount}>₹{result.grossAmount.toLocaleString('en-IN')}</Text>

                            <View style={calcStyles.promptBadge}>
                                <Ionicons name="shield-checkmark" size={13} color="#166534" />
                                <Text style={calcStyles.promptBadgeText}>
                                    Pay before prompt rebate date: ₹{result.netAfterRebate.toLocaleString('en-IN')} (Save ₹{result.promptRebate})
                                </Text>
                            </View>

                            <View style={calcStyles.breakdownMatrix}>
                                <View style={calcStyles.breakRow}>
                                    <Text style={calcStyles.breakLabel}>Energy Charges ({result.netUnits} kWh)</Text>
                                    <Text style={calcStyles.breakVal}>₹{result.totalEnergyCharge.toFixed(2)}</Text>
                                </View>
                                <View style={calcStyles.breakRow}>
                                    <Text style={calcStyles.breakLabel}>Fixed Charge ({loadKw} kW @ ₹40)</Text>
                                    <Text style={calcStyles.breakVal}>₹{result.fixedCharge.toFixed(2)}</Text>
                                </View>
                                <View style={calcStyles.breakRow}>
                                    <Text style={calcStyles.breakLabel}>Electricity Duty (5%)</Text>
                                    <Text style={calcStyles.breakVal}>₹{result.electricityDuty.toFixed(2)}</Text>
                                </View>
                                <View style={calcStyles.breakRow}>
                                    <Text style={calcStyles.breakLabel}>FPPA Adjustment (₹0.15/U)</Text>
                                    <Text style={calcStyles.breakVal}>₹{result.fppaCharge.toFixed(2)}</Text>
                                </View>
                            </View>
                        </View>

                        {/* TELESCOPIC SLAB ALLOCATION */}
                        <Text style={[calcStyles.label, { marginTop: 14 }]}>OERC Slab Unit Allocation</Text>
                        <View style={calcStyles.slabTable}>
                            {result.slabBreakdown.map((s, idx) => (
                                <View key={s.id || idx} style={calcStyles.slabRow}>
                                    <View style={{ flex: 1 }}>
                                        <Text style={calcStyles.slabName}>{s.label}</Text>
                                        <Text style={calcStyles.slabRate}>₹{s.rate.toFixed(2)} / unit</Text>
                                    </View>
                                    <Text style={calcStyles.slabUnits}>{s.allocatedUnits} units</Text>
                                    <Text style={calcStyles.slabCost}>₹{s.cost.toFixed(2)}</Text>
                                </View>
                            ))}
                        </View>

                        {/* WHAT-IF SAVINGS SIMULATION */}
                        <View style={calcStyles.whatIfBox}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                                <Ionicons name="sparkles" size={15} color="#16A34A" />
                                <Text style={calcStyles.whatIfTitle}>What-If Energy Saver</Text>
                            </View>
                            <Text style={calcStyles.whatIfDesc}>
                                Reducing usage by 30 units (to {whatIf.targetUnits} units) drops your bill by{' '}
                                <Text style={{ fontWeight: '800', color: '#166534' }}>
                                    ₹{whatIf.amountSaved} ({whatIf.percentSavings}%)
                                </Text>
                                .
                            </Text>
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}

// ==========================================
// 3. MULTIPLE CONNECTIONS MODAL (FEATURE 14)
// ==========================================
export function ConnectionsModal({ visible, onClose, userId = 'usr_biswajit', onSelectConnection }) {
    const { colors: themeColors, isDark } = useTheme();
    const [connections, setConnections] = useState(connectionService.getConnections(userId));
    const [activeConn, setActiveConn] = useState(connectionService.getActiveConnection(userId));
    const [isAddMode, setIsAddMode] = useState(false);
    const [newConsumerNo, setNewConsumerNo] = useState('');
    const [newName, setNewName] = useState('');
    const [newDiscom, setNewDiscom] = useState('TPCODL');

    useEffect(() => {
        setConnections(connectionService.getConnections(userId));
        setActiveConn(connectionService.getActiveConnection(userId));
        const unsub = connectionService.subscribe(() => {
            setConnections(connectionService.getConnections(userId));
            setActiveConn(connectionService.getActiveConnection(userId));
        });
        return unsub;
    }, [userId, visible]);

    const handleSwitch = (conn) => {
        connectionService.switchActiveConnection(userId, conn.id);
        setActiveConn(conn);
        if (onSelectConnection) onSelectConnection(conn);
        Alert.alert('Connection Switched', `Now managing: ${conn.name} (${conn.consumerNumber})`);
        onClose();
    };

    const handleAdd = () => {
        if (!newConsumerNo.trim() || newConsumerNo.trim().length < 8) {
            Alert.alert('Validation Error', 'Please enter a valid 10-12 digit consumer number.');
            return;
        }

        const added = connectionService.addConnection(userId, {
            name: newName.trim() || `Odisha Meter (${newConsumerNo.slice(-4)})`,
            consumerNumber: newConsumerNo.trim(),
            discom: newDiscom === 'TPCODL' ? 'TP Central (TPCODL)' : 'TP Western (TPWODL)',
        });

        setIsAddMode(false);
        setNewConsumerNo('');
        setNewName('');
        Alert.alert('Account Linked', `Successfully linked consumer number ${added.consumerNumber}.`);
    };

    const summary = connectionService.getPortfolioSummary(userId);

    return (
        <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
            <View style={modalStyles.overlay}>
                <View style={[modalStyles.sheet, { backgroundColor: isDark ? '#111827' : '#FFFFFF', borderColor: isDark ? 'rgba(56, 189, 248, 0.3)' : '#E2E8F0', borderTopWidth: isDark ? 1.5 : 0 }]}>
                    <View style={modalStyles.headerRow}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                            <View style={[modalStyles.badgeIcon, { backgroundColor: '#EFF6FF' }]}>
                                <Ionicons name="git-network-outline" size={18} color={colors.primary} />
                            </View>
                            <View>
                                <Text style={[modalStyles.sheetTitle, isDark && { color: '#F8FAFC' }]}>Manage Multiple Connections</Text>
                                <Text style={modalStyles.sheetSubtitle}>Switch between your electricity meters</Text>
                            </View>
                        </View>
                        <TouchableOpacity onPress={onClose} style={modalStyles.closeBtn}>
                            <Ionicons name="close" size={20} color="#1E293B" />
                        </TouchableOpacity>
                    </View>

                    {/* Portfolio Summary Card */}
                    <View style={connStyles.portfolioCard}>
                        <View style={connStyles.portfolioStat}>
                            <Text style={connStyles.statNum}>{summary.totalConnections}</Text>
                            <Text style={connStyles.statLabel}>Connections</Text>
                        </View>
                        <View style={connStyles.portfolioDivider} />
                        <View style={connStyles.portfolioStat}>
                            <Text style={connStyles.statNum}>{summary.totalUnits} kWh</Text>
                            <Text style={connStyles.statLabel}>Combined Usage</Text>
                        </View>
                        <View style={connStyles.portfolioDivider} />
                        <View style={connStyles.portfolioStat}>
                            <Text style={connStyles.statNum}>{summary.totalAmount}</Text>
                            <Text style={connStyles.statLabel}>Total Due</Text>
                        </View>
                    </View>

                    {/* Add Mode Toggle */}
                    {!isAddMode ? (
                        <>
                            <ScrollView style={{ maxHeight: 300 }} showsVerticalScrollIndicator={false}>
                                {connections.map((c) => {
                                    const isSelected = activeConn && activeConn.id === c.id;
                                    return (
                                        <TouchableOpacity
                                            key={c.id}
                                            style={[connStyles.connCard, isSelected && connStyles.connCardActive]}
                                            onPress={() => handleSwitch(c)}
                                        >
                                            <View style={connStyles.connIcon}>
                                                <Ionicons
                                                    name="flash"
                                                    size={16}
                                                    color={isSelected ? '#FFFFFF' : colors.primary}
                                                />
                                            </View>
                                            <View style={{ flex: 1, marginLeft: 10 }}>
                                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                                                    <Text style={connStyles.connName}>{c.name}</Text>
                                                    {c.isPrimary && (
                                                        <Text style={connStyles.primaryPill}>PRIMARY</Text>
                                                    )}
                                                </View>
                                                <Text style={connStyles.connMeta}>
                                                    {c.consumerNumber} • {c.sanctionedLoad}
                                                </Text>
                                                <Text style={connStyles.connSub}>{c.discom}</Text>
                                            </View>
                                            <View style={{ alignItems: 'flex-end' }}>
                                                <Text style={connStyles.connAmount}>{c.currentBillAmount}</Text>
                                                <Text style={connStyles.connUnits}>{c.currentUnits} kWh</Text>
                                            </View>
                                        </TouchableOpacity>
                                    );
                                })}
                            </ScrollView>

                            <TouchableOpacity
                                style={connStyles.addBtn}
                                onPress={() => setIsAddMode(true)}
                            >
                                <Ionicons name="add-circle-outline" size={18} color="#FFFFFF" />
                                <Text style={connStyles.addBtnText}>Link New Consumer Account</Text>
                            </TouchableOpacity>
                        </>
                    ) : (
                        /* Add Connection Form */
                        <View style={connStyles.addForm}>
                            <Text style={connStyles.formTitle}>Link Another Electricity Connection</Text>

                            <Text style={calcStyles.label}>Account Nickname</Text>
                            <TextInput
                                style={calcStyles.inputWrap}
                                placeholder="e.g. Cuttack Rental / Factory"
                                value={newName}
                                onChangeText={setNewName}
                            />

                            <Text style={[calcStyles.label, { marginTop: 10 }]}>Consumer Number (11-12 Digits)</Text>
                            <TextInput
                                style={calcStyles.inputWrap}
                                placeholder="10084729104"
                                keyboardType="number-pad"
                                value={newConsumerNo}
                                onChangeText={setNewConsumerNo}
                            />

                            <View style={modalStyles.footerRow}>
                                <TouchableOpacity onPress={() => setIsAddMode(false)}>
                                    <Text style={modalStyles.footerActionText}>Cancel</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={connStyles.saveBtn} onPress={handleAdd}>
                                    <Text style={connStyles.saveBtnText}>Verify & Save</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}
                </View>
            </View>
        </Modal>
    );
}

// ==========================================
// 4. OFFLINE STATUS BANNER (FEATURE 15)
// ==========================================
export function OfflineStatusBanner({ onToggleOnline }) {
    const [status, setStatus] = useState(offlineService.getConnectionStatus());

    useEffect(() => {
        const unsub = offlineService.subscribe((s) => setStatus(s));
        return unsub;
    }, []);

    const toggleSimulatedState = () => {
        const next = !status.isOnline;
        offlineService.setNetworkState(next);
        if (onToggleOnline) onToggleOnline(next);
        Alert.alert(
            next ? 'Back Online' : 'Switched to Offline Mode',
            next
                ? 'Cloud & database sync resumed. Offline sync queue processed.'
                : `Offline mode activated. ${status.cachedItemsCount || 4} bills & insights available locally in cache.`
        );
    };

    return (
        <TouchableOpacity
            style={[
                bannerStyles.banner,
                status.isOnline ? bannerStyles.bannerOnline : bannerStyles.bannerOffline,
            ]}
            onPress={toggleSimulatedState}
            activeOpacity={0.8}
        >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
                <View
                    style={[
                        bannerStyles.statusDot,
                        { backgroundColor: status.isOnline ? '#16A34A' : '#EA580C' },
                    ]}
                />
                <Text style={bannerStyles.bannerText}>
                    {status.isOnline
                        ? 'Online · Cloud & DB Synced'
                        : `Offline Mode · 4 Cached Bills Available (${offlineService.getCacheSizeKb()} KB)`}
                </Text>
            </View>
            <Text style={bannerStyles.toggleText}>
                {status.isOnline ? 'Test Offline' : 'Go Online'}
            </Text>
        </TouchableOpacity>
    );
}

const modalStyles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(15, 23, 42, 0.55)',
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 22,
        borderTopRightRadius: 22,
        padding: 20,
        maxHeight: '85%',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 14,
    },
    badgeIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#FEE2E2',
        alignItems: 'center',
        justifyContent: 'center',
    },
    sheetTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: '#0F172A',
    },
    sheetSubtitle: {
        fontSize: 11,
        color: colors.textSecondary,
    },
    closeBtn: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    filterRow: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 14,
    },
    filterPill: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        backgroundColor: '#F1F5F9',
    },
    filterPillActive: {
        backgroundColor: colors.primary,
    },
    filterPillText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#475569',
    },
    filterPillTextActive: {
        color: '#FFFFFF',
    },
    notifCard: {
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        padding: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    notifCardUnread: {
        backgroundColor: '#EFF6FF',
        borderColor: '#BFDBFE',
    },
    notifTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    notifTitle: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1E293B',
    },
    notifTime: {
        fontSize: 10,
        color: colors.textSecondary,
    },
    notifMsg: {
        fontSize: 12,
        color: '#475569',
        lineHeight: 16,
        marginBottom: 10,
    },
    notifActionsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    actionBtn: {
        backgroundColor: colors.primary,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    actionBtnText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    dismissBtn: {
        paddingHorizontal: 10,
        paddingVertical: 6,
    },
    dismissBtnText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#64748B',
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: 35,
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: '#1E293B',
        marginTop: 10,
    },
    emptySubtitle: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 2,
    },
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 14,
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
    },
    footerActionText: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.primary,
    },
});

const calcStyles = StyleSheet.create({
    label: {
        fontSize: 11,
        fontWeight: '700',
        color: '#334155',
        marginBottom: 4,
    },
    chipRow: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 12,
    },
    catChip: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        backgroundColor: '#F1F5F9',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    catChipActive: {
        backgroundColor: '#EFF6FF',
        borderColor: colors.primary,
    },
    catChipText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#475569',
    },
    catChipTextActive: {
        color: colors.primary,
        fontWeight: '700',
    },
    inputsGrid: {
        flexDirection: 'row',
        gap: 10,
    },
    inputWrap: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 8,
        paddingHorizontal: 10,
        height: 40,
        gap: 6,
    },
    input: {
        flex: 1,
        fontSize: 13,
        color: '#0F172A',
        paddingVertical: 0,
    },
    presetsRow: {
        flexDirection: 'row',
        gap: 6,
        marginTop: 8,
        marginBottom: 14,
    },
    presetBtn: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        backgroundColor: '#F1F5F9',
    },
    presetBtnActive: {
        backgroundColor: colors.primary,
    },
    presetText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#475569',
    },
    presetTextActive: {
        color: '#FFFFFF',
    },
    resultCard: {
        backgroundColor: '#0F172A',
        borderRadius: 14,
        padding: 16,
        marginTop: 4,
    },
    resultEyebrow: {
        fontSize: 10,
        fontWeight: '800',
        color: '#94A3B8',
        letterSpacing: 0.5,
    },
    resultAmount: {
        fontSize: 26,
        fontWeight: '900',
        color: '#FFFFFF',
        marginTop: 2,
    },
    promptBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#DCFCE7',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        gap: 5,
        marginTop: 8,
        marginBottom: 12,
    },
    promptBadgeText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#166534',
    },
    breakdownMatrix: {
        borderTopWidth: 1,
        borderTopColor: '#334155',
        paddingTop: 8,
        gap: 4,
    },
    breakRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    breakLabel: {
        fontSize: 11,
        color: '#94A3B8',
    },
    breakVal: {
        fontSize: 11,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    slabTable: {
        backgroundColor: '#F8FAFC',
        borderRadius: 10,
        padding: 10,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        gap: 6,
    },
    slabRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    slabName: {
        fontSize: 12,
        fontWeight: '700',
        color: '#1E293B',
    },
    slabRate: {
        fontSize: 10,
        color: colors.textSecondary,
    },
    slabUnits: {
        fontSize: 11,
        fontWeight: '600',
        color: '#475569',
    },
    slabCost: {
        fontSize: 12,
        fontWeight: '800',
        color: colors.primary,
    },
    whatIfBox: {
        backgroundColor: '#F0FDF4',
        borderRadius: 10,
        padding: 12,
        marginTop: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#BBF7D0',
    },
    whatIfTitle: {
        fontSize: 12,
        fontWeight: '800',
        color: '#166534',
    },
    whatIfDesc: {
        fontSize: 11,
        color: '#15803D',
        marginTop: 3,
        lineHeight: 16,
    },
});

const connStyles = StyleSheet.create({
    portfolioCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        padding: 12,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    portfolioStat: {
        flex: 1,
        alignItems: 'center',
    },
    statNum: {
        fontSize: 14,
        fontWeight: '800',
        color: '#0F172A',
    },
    statLabel: {
        fontSize: 10,
        color: colors.textSecondary,
        marginTop: 2,
    },
    portfolioDivider: {
        width: 1,
        height: 28,
        backgroundColor: '#E2E8F0',
    },
    connCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 12,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    connCardActive: {
        backgroundColor: '#EFF6FF',
        borderColor: colors.primary,
    },
    connIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    connName: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1E293B',
    },
    primaryPill: {
        fontSize: 9,
        fontWeight: '800',
        color: colors.primary,
        backgroundColor: '#E0E7FF',
        paddingHorizontal: 5,
        paddingVertical: 1,
        borderRadius: 4,
    },
    connMeta: {
        fontSize: 11,
        color: colors.textSecondary,
        marginTop: 1,
    },
    connSub: {
        fontSize: 10,
        color: '#94A3B8',
    },
    connAmount: {
        fontSize: 13,
        fontWeight: '800',
        color: '#0F172A',
    },
    connUnits: {
        fontSize: 10,
        color: colors.textSecondary,
    },
    addBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.primary,
        paddingVertical: 11,
        borderRadius: 10,
        gap: 6,
        marginTop: 8,
    },
    addBtnText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    addForm: {
        paddingVertical: 10,
    },
    formTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 12,
    },
    saveBtn: {
        backgroundColor: colors.primary,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    saveBtnText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#FFFFFF',
    },
});

const bannerStyles = StyleSheet.create({
    banner: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        marginBottom: 12,
    },
    bannerOnline: {
        backgroundColor: '#F0FDF4',
        borderColor: '#BBF7D0',
    },
    bannerOffline: {
        backgroundColor: '#FFF7ED',
        borderColor: '#FFEDD5',
    },
    statusDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
    },
    bannerText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#1E293B',
    },
    toggleText: {
        fontSize: 10,
        fontWeight: '700',
        color: colors.primary,
        textDecorationLine: 'underline',
    },
});
