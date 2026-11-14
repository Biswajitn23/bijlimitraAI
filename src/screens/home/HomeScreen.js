import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    Pressable,
    StatusBar,
    Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { NotificationsModal, CalculatorModal, ConnectionsModal, OfflineStatusBanner } from '../../components/FeatureModals';
import { useTheme } from '../../context/ThemeContext';
import { AnimatedElectricMeter, LiveGridWave } from '../../components/EnergyGraphics';

const homeTranslations = {
    English: {
        greeting: 'Namaste',
        meterActive: 'Meter Active',
        currentBill: 'CURRENT BILL DUE',
        daysLeft: '5 days left',
        dueDate: 'Due date',
        billingCycle: 'Billing cycle',
        dailyAverage: 'Avg. Daily',
        unitsDay: 'units/day',
        lower: '8% lower',
        payNow: 'Pay Now via UPI',
        breakdown: 'AI Bill Breakdown',
        scanUpload: 'Scan & Upload Bill',
        scanDescription: 'Let BijliMitra read your meter reading, tariff slab and bill details.',
        takePhoto: 'Take Photo',
        uploadPdf: 'Upload PDF',
        quickServices: 'Quick Services',
        selfCare: 'TPCODL Self-Care',
        tariff: 'Tariff Slabs',
        currentSlab: 'Current: Slab 3',
        solar: 'Solar Calculator',
        solarSave: 'Save up to 60%',
        outage: 'Outage Radar',
        noOutage: 'No cuts scheduled',
        meterCheck: 'Meter Check',
        meterVerify: 'OCR self-verify',
        recentActivity: 'Recent Activity & Alerts',
        viewAll: 'View All',
        tariffAlert: 'Tariff Slab Alert',
        tariffMessage: 'You entered Slab 3 (₹6.20/unit) after reaching 300 units.',
        billPaid: 'Bill Paid · ₹2,690.00',
        paidMessage: 'Paid on 20 Sep 2026 via PhonePe. Receipt available.',
        success: 'Success',
        footer: 'Sample preview data · Verify bills with your electricity provider',
        active: 'Active',
        consumer: 'Consumer ID',
    },
    Hindi: {
        greeting: 'नमस्ते',
        meterActive: 'मीटर चालू',
        currentBill: 'वर्तमान बिल बकाया',
        daysLeft: '5 दिन बाकी',
        dueDate: 'अंतिम तिथि',
        billingCycle: 'बिलिंग अवधि',
        dailyAverage: 'औसत दैनिक',
        unitsDay: 'यूनिट/दिन',
        lower: '8% कम',
        payNow: 'UPI से भुगतान करें',
        breakdown: 'AI बिल विवरण',
        scanUpload: 'बिल स्कैन और अपलोड करें',
        scanDescription: 'बिजलीमित्र को मीटर रीडिंग, टैरिफ स्लैब और बिल विवरण पढ़ने दें।',
        takePhoto: 'फोटो लें',
        uploadPdf: 'PDF अपलोड करें',
        quickServices: 'त्वरित सेवाएं',
        selfCare: 'TPCODL सेल्फ-केयर',
        tariff: 'टैरिफ स्लैब',
        currentSlab: 'वर्तमान: स्लैब 3',
        solar: 'सोलर कैलकुलेटर',
        solarSave: '60% तक बचत',
        outage: 'बिजली कटौती जानकारी',
        noOutage: 'कोई कटौती निर्धारित नहीं',
        meterCheck: 'मीटर जांच',
        meterVerify: 'OCR से जांचें',
        recentActivity: 'हाल की गतिविधियां और अलर्ट',
        viewAll: 'सभी देखें',
        tariffAlert: 'टैरिफ स्लैब अलर्ट',
        tariffMessage: '300 यूनिट के बाद आप स्लैब 3 (₹6.20/यूनिट) में पहुंच गए।',
        billPaid: 'बिल भुगतान हुआ · ₹2,690.00',
        paidMessage: '20 Sep 2026 को PhonePe से भुगतान किया गया। रसीद उपलब्ध है।',
        success: 'सफल',
        footer: 'सैंपल डेटा · अपने बिजली प्रदाता से बिल की पुष्टि करें',
        active: 'चालू',
        consumer: 'उपभोक्ता ID',
    },
    Odia: {
        greeting: 'ନମସ୍କାର',
        meterActive: 'ମିଟର ଚାଲୁ ଅଛି',
        currentBill: 'ବର୍ତ୍ତମାନର ବକେୟା ବିଲ୍',
        daysLeft: '5 ଦିନ ବାକି',
        dueDate: 'ଦେୟ ତାରିଖ',
        billingCycle: 'ବିଲିଂ ଅବଧି',
        dailyAverage: 'ହାରାହାରି ଦୈନିକ',
        unitsDay: 'ୟୁନିଟ୍/ଦିନ',
        lower: '8% କମ୍',
        payNow: 'UPI ମାଧ୍ୟମରେ ପ୍ରଦାନ କରନ୍ତୁ',
        breakdown: 'AI ବିଲ୍ ବିବରଣୀ',
        scanUpload: 'ବିଲ୍ ସ୍କାନ୍ ଏବଂ ଅପଲୋଡ୍',
        scanDescription: 'ବିଜୁଳିମିତ୍ରକୁ ମିଟର ରିଡିଂ, ଟାରିଫ୍ ସ୍ଲାବ୍ ଓ ବିଲ୍ ବିବରଣୀ ପଢ଼ିବାକୁ ଦିଅନ୍ତୁ।',
        takePhoto: 'ଫଟୋ ଉଠାନ୍ତୁ',
        uploadPdf: 'PDF ଅପଲୋଡ୍',
        quickServices: 'ତ୍ୱରିତ ସେବା',
        selfCare: 'TPCODL ସେଲ୍ଫ-କେୟାର',
        tariff: 'ଟାରିଫ୍ ସ୍ଲାବ୍',
        currentSlab: 'ଚଳିତ: ସ୍ଲାବ୍ 3',
        solar: 'ସୌର କାଲକୁଲେଟର',
        solarSave: '60% ପର୍ଯ୍ୟନ୍ତ ସଞ୍ଚୟ',
        outage: 'ବିଦ୍ୟୁତ୍ କାଟ ସୂଚନା',
        noOutage: 'କୌଣସି କାଟ ସୂଚନା ନାହିଁ',
        meterCheck: 'ମିଟର ଯାଞ୍ଚ',
        meterVerify: 'OCR ମାଧ୍ୟମରେ ଯାଞ୍ଚ',
        recentActivity: 'ସାମ୍ପ୍ରତିକ କାର୍ଯ୍ୟକଳାପ ଓ ଆଲର୍ଟ',
        viewAll: 'ସମସ୍ତ ଦେଖନ୍ତୁ',
        tariffAlert: 'ଟାରିଫ୍ ସ୍ଲାବ୍ ଆଲର୍ଟ',
        tariffMessage: '300 ୟୁନିଟ୍ ପରେ ଆପଣ ସ୍ଲାବ୍ 3 (₹6.20/ୟୁନିଟ୍) ରେ ପ୍ରବେଶ କଲେ।',
        billPaid: 'ବିଲ୍ ପୈଠ ହୋଇଛି · ₹2,690.00',
        paidMessage: '20 Sep 2026 ରେ PhonePe ମାଧ୍ୟମରେ ପୈଠ ହୋଇଛି। ରସିଦ ଉପଲବ୍ଧ।',
        success: 'ସଫଳ',
        footer: 'ନମୁନା ତଥ୍ୟ · ଆପଣଙ୍କ ବିଦ୍ୟୁତ ବିତରଣ କମ୍ପାନୀ ସହିତ ଯାଞ୍ଚ କରନ୍ତୁ',
        active: 'ସକ୍ରିୟ',
        consumer: 'ଉପଭୋକ୍ତା ID',
    },
};

export default function HomeScreen({ navigation }) {
    const { language, setLanguage } = useLanguage();
    const { currentUser, userSpecificData } = useAuth();
    const { colors, isDark } = useTheme();
    const [isNotifModalVisible, setIsNotifModalVisible] = useState(false);
    const [isCalcModalVisible, setIsCalcModalVisible] = useState(false);
    const [isConnModalVisible, setIsConnModalVisible] = useState(false);
    const [notifFilter, setNotifFilter] = useState('all');

    const firstName = currentUser?.name ? currentUser.name.split(' ')[0] : 'Consumer';
    const tr = homeTranslations[language] || homeTranslations.English;

    const notify = (title) =>
        Alert.alert(
            title,
            'This frontend preview uses sample data. This feature will be connected later.'
        );

    const toggleLanguage = () => {
        if (language === 'English') setLanguage('Hindi');
        else if (language === 'Hindi') setLanguage('Odia');
        else setLanguage('English');
    };

    return (
        <SafeAreaView style={[styles.root, { backgroundColor: isDark ? '#0B0F19' : '#F8FAFC' }]} edges={['top']}>
            <StatusBar
                barStyle={isDark ? 'light-content' : 'dark-content'}
                backgroundColor={isDark ? '#0B0F19' : '#F8FAFC'}
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.content}
            >
                {/* 1. TOP APP BAR */}
                <View style={[styles.topbar, { borderBottomColor: isDark ? '#1E293B' : '#E2E8F0' }]}>
                    <Pressable
                        style={[styles.avatarButton, { backgroundColor: isDark ? '#1E293B' : '#EFF6FF', borderColor: isDark ? '#334155' : '#DBEAFE' }]}
                        onPress={() => navigation.navigate('Profile')}
                    >
                        <Text style={[styles.avatarText, { color: isDark ? '#60A5FA' : '#1E40AF' }]}>
                            {currentUser?.avatar || 'BM'}
                        </Text>
                    </Pressable>

                    <View style={styles.topInfo}>
                        <Text style={[styles.greetingText, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                            {tr.greeting}, {firstName}
                        </Text>
                        <Pressable
                            style={styles.consumerRow}
                            onPress={() => setIsConnModalVisible(true)}
                        >
                            <Text style={[styles.consumerNumber, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                                {currentUser?.consumerNumber || '10084729104'}
                            </Text>
                            <View style={[styles.discomPill, { backgroundColor: isDark ? 'rgba(59, 130, 246, 0.15)' : '#EFF6FF' }]}>
                                <Text style={[styles.discomPillText, { color: isDark ? '#60A5FA' : '#1E40AF' }]}>
                                    {(currentUser?.discom?.split(' ')[0] || 'TPCODL')} ▾
                                </Text>
                            </View>
                        </Pressable>
                    </View>

                    <View style={styles.topActions}>
                        <Pressable
                            style={[styles.langChip, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : '#E2E8F0' }]}
                            onPress={toggleLanguage}
                        >
                            <Ionicons name="globe-outline" size={14} color={isDark ? '#38BDF8' : '#1E40AF'} />
                            <Text style={[styles.langChipText, { color: isDark ? '#38BDF8' : '#1E40AF' }]}>
                                {language === 'English' ? 'EN' : language === 'Hindi' ? 'हिन्दी' : 'ଓଡ଼ିଆ'}
                            </Text>
                        </Pressable>

                        <Pressable
                            style={[styles.iconButton, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: isDark ? '#334155' : '#E2E8F0' }]}
                            onPress={() => {
                                setNotifFilter('all');
                                setIsNotifModalVisible(true);
                            }}
                        >
                            <Ionicons
                                name="notifications-outline"
                                size={19}
                                color={isDark ? '#F8FAFC' : '#0F172A'}
                            />
                            <View style={styles.notifBadge} />
                        </Pressable>
                    </View>
                </View>

                <OfflineStatusBanner />

                {/* 2. CURRENT BILL HERO CARD */}
                <View
                    style={[
                        styles.heroBillCard,
                        {
                            backgroundColor: isDark ? '#111827' : '#FFFFFF',
                            borderColor: isDark ? '#1E293B' : '#E2E8F0',
                        },
                    ]}
                >
                    {/* Top Row Status */}
                    <View style={styles.billHeaderRow}>
                        <View style={[styles.tagBadge, { backgroundColor: isDark ? 'rgba(59, 130, 246, 0.12)' : '#EFF6FF' }]}>
                            <Ionicons name="flash" size={12} color={isDark ? '#60A5FA' : '#1E40AF'} />
                            <Text style={[styles.tagBadgeText, { color: isDark ? '#60A5FA' : '#1E40AF' }]}>
                                {(currentUser?.tariffCategory || 'DOMESTIC LT')} · {tr.active}
                            </Text>
                        </View>

                        <View style={[styles.dueBadge, { backgroundColor: isDark ? 'rgba(245, 158, 11, 0.15)' : '#FEF3C7' }]}>
                            <Ionicons name="time-outline" size={12} color="#D97706" />
                            <Text style={styles.dueBadgeText}>{tr.daysLeft}</Text>
                        </View>
                    </View>

                    {/* Amount & Due Date */}
                    <View style={styles.amountSection}>
                        <Text style={[styles.billLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                            {tr.currentBill}
                        </Text>
                        <View style={styles.amountRow}>
                            <Text style={[styles.billAmount, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                                {userSpecificData?.stats?.currentMonthAmount || '₹1,248.00'}
                            </Text>
                            <Text style={[styles.rebateNote, { color: '#059669' }]}>
                                Save ₹24.96 if paid before due date
                            </Text>
                        </View>
                        <Text style={[styles.dueDateText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                            {tr.dueDate}: <Text style={{ fontWeight: '700', color: isDark ? '#F8FAFC' : '#0F172A' }}>19 Nov 2026</Text> (Cycle: 01 Oct – 31 Oct)
                        </Text>
                    </View>

                    {/* Metrics Bar */}
                    <View style={[styles.billMetricsRow, { backgroundColor: isDark ? '#0B0F19' : '#F8FAFC', borderColor: isDark ? '#1E293B' : '#EEF2F6' }]}>
                        <View style={styles.billMetricItem}>
                            <Text style={[styles.billMetricLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>Consumption</Text>
                            <Text style={[styles.billMetricValue, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                                {userSpecificData?.stats?.currentMonthUnits || 240} <Text style={styles.metricUnit}>kWh</Text>
                            </Text>
                            <Text style={[styles.billMetricSub, { color: '#059669' }]}>↘ {tr.lower}</Text>
                        </View>

                        <View style={[styles.billMetricDivider, { backgroundColor: isDark ? '#1E293B' : '#E2E8F0' }]} />

                        <View style={styles.billMetricItem}>
                            <Text style={[styles.billMetricLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>{tr.dailyAverage}</Text>
                            <Text style={[styles.billMetricValue, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                                10.4 <Text style={styles.metricUnit}>u/day</Text>
                            </Text>
                            <Text style={[styles.billMetricSub, { color: isDark ? '#94A3B8' : '#64748B' }]}>Normal pace</Text>
                        </View>

                        <View style={[styles.billMetricDivider, { backgroundColor: isDark ? '#1E293B' : '#E2E8F0' }]} />

                        <View style={styles.billMetricItem}>
                            <Text style={[styles.billMetricLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>Active Slab</Text>
                            <Text style={[styles.billMetricValue, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                                Slab 3
                            </Text>
                            <Text style={[styles.billMetricSub, { color: '#D97706' }]}>₹6.20/unit</Text>
                        </View>
                    </View>

                    {/* Action Buttons */}
                    <View style={styles.billActionsRow}>
                        <Pressable
                            style={[styles.primaryPayBtn, { backgroundColor: isDark ? '#2563EB' : '#1E40AF' }]}
                            onPress={() => notify('Pay bill via UPI')}
                        >
                            <Ionicons name="wallet-outline" size={18} color="#FFFFFF" />
                            <Text style={styles.primaryPayBtnText}>{tr.payNow}</Text>
                        </Pressable>

                        <Pressable
                            style={[
                                styles.secondaryBtn,
                                {
                                    backgroundColor: isDark ? '#1E293B' : '#EFF6FF',
                                    borderColor: isDark ? '#334155' : '#DBEAFE',
                                },
                            ]}
                            onPress={() => notify('AI Bill Breakdown')}
                        >
                            <Ionicons name="sparkles-outline" size={17} color={isDark ? '#60A5FA' : '#1E40AF'} />
                            <Text style={[styles.secondaryBtnText, { color: isDark ? '#60A5FA' : '#1E40AF' }]}>
                                {tr.breakdown}
                            </Text>
                        </Pressable>
                    </View>
                </View>

                {/* 3. EXECUTIVE SMART METER TELEMETRY */}
                <AnimatedElectricMeter
                    consumerNumber={currentUser?.consumerNumber || '10084729104'}
                    reading={userSpecificData?.bills?.[0]?.currReading || 14788}
                    units={userSpecificData?.stats?.currentMonthUnits || 240}
                    status="ACTIVE"
                />

                {/* 4. INSTANT SMART BILL SCAN & UPLOAD */}
                <View
                    style={[
                        styles.scanBanner,
                        {
                            backgroundColor: isDark ? '#111827' : '#FFFFFF',
                            borderColor: isDark ? '#1E293B' : '#E2E8F0',
                        },
                    ]}
                >
                    <View style={styles.scanLeft}>
                        <View style={[styles.scanIconWrap, { backgroundColor: isDark ? 'rgba(59, 130, 246, 0.15)' : '#EFF6FF' }]}>
                            <Ionicons name="scan" size={22} color={isDark ? '#60A5FA' : '#1E40AF'} />
                        </View>
                        <View style={{ flex: 1 }}>
                            <View style={styles.scanHeaderTitleRow}>
                                <Text style={[styles.scanTitle, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                                    {tr.scanUpload}
                                </Text>
                                <View style={[styles.fastAiPill, { backgroundColor: isDark ? 'rgba(16, 185, 129, 0.15)' : '#ECFDF5' }]}>
                                    <Text style={[styles.fastAiText, { color: isDark ? '#34D399' : '#059669' }]}>FAST OCR</Text>
                                </View>
                            </View>
                            <Text style={[styles.scanDescription, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                                {tr.scanDescription}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.scanActionsRow}>
                        <Pressable
                            style={[styles.scanActionBtn, { backgroundColor: isDark ? '#1E293B' : '#0F172A' }]}
                            onPress={() => notify('Take Photo')}
                        >
                            <Ionicons name="camera-outline" size={15} color="#FFFFFF" />
                            <Text style={styles.scanActionBtnText}>{tr.takePhoto}</Text>
                        </Pressable>

                        <Pressable
                            style={[
                                styles.scanActionBtnSecondary,
                                {
                                    backgroundColor: isDark ? '#1E293B' : '#F8FAFC',
                                    borderColor: isDark ? '#334155' : '#CBD5E1',
                                },
                            ]}
                            onPress={() => notify('Upload PDF')}
                        >
                            <Ionicons name="document-attach-outline" size={15} color={isDark ? '#F8FAFC' : '#0F172A'} />
                            <Text style={[styles.scanActionBtnSecondaryText, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                                {tr.uploadPdf}
                            </Text>
                        </Pressable>
                    </View>
                </View>

                {/* 5. QUICK SERVICES GRID */}
                <View style={styles.sectionHeaderRow}>
                    <Text style={[styles.sectionHeading, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                        {tr.quickServices}
                    </Text>
                    <Pressable onPress={() => notify('Self-care services')}>
                        <Text style={[styles.sectionLink, { color: isDark ? '#60A5FA' : '#1E40AF' }]}>
                            {tr.selfCare}
                        </Text>
                    </Pressable>
                </View>

                <View style={styles.quickGrid}>
                    <Pressable
                        style={[
                            styles.quickTile,
                            {
                                backgroundColor: isDark ? '#111827' : '#FFFFFF',
                                borderColor: isDark ? '#1E293B' : '#E2E8F0',
                            },
                        ]}
                        onPress={() => setIsCalcModalVisible(true)}
                    >
                        <View style={[styles.quickTileIcon, { backgroundColor: isDark ? 'rgba(59, 130, 246, 0.12)' : '#EFF6FF' }]}>
                            <Ionicons name="calculator-outline" size={20} color={isDark ? '#60A5FA' : '#1E40AF'} />
                        </View>
                        <Text style={[styles.quickTileTitle, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>{tr.tariff}</Text>
                        <Text style={[styles.quickTileSub, { color: isDark ? '#94A3B8' : '#64748B' }]}>{tr.currentSlab}</Text>
                    </Pressable>

                    <Pressable
                        style={[
                            styles.quickTile,
                            {
                                backgroundColor: isDark ? '#111827' : '#FFFFFF',
                                borderColor: isDark ? '#1E293B' : '#E2E8F0',
                            },
                        ]}
                        onPress={() => setIsCalcModalVisible(true)}
                    >
                        <View style={[styles.quickTileIcon, { backgroundColor: isDark ? 'rgba(245, 158, 11, 0.12)' : '#FEF3C7' }]}>
                            <Ionicons name="sunny-outline" size={20} color="#D97706" />
                        </View>
                        <Text style={[styles.quickTileTitle, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>{tr.solar}</Text>
                        <Text style={[styles.quickTileSub, { color: isDark ? '#94A3B8' : '#64748B' }]}>{tr.solarSave}</Text>
                    </Pressable>

                    <Pressable
                        style={[
                            styles.quickTile,
                            {
                                backgroundColor: isDark ? '#111827' : '#FFFFFF',
                                borderColor: isDark ? '#1E293B' : '#E2E8F0',
                            },
                        ]}
                        onPress={() => {
                            setNotifFilter('outage');
                            setIsNotifModalVisible(true);
                        }}
                    >
                        <View style={[styles.quickTileIcon, { backgroundColor: isDark ? 'rgba(239, 68, 68, 0.12)' : '#FEE2E2' }]}>
                            <Ionicons name="flash-off-outline" size={20} color="#DC2626" />
                        </View>
                        <Text style={[styles.quickTileTitle, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>{tr.outage}</Text>
                        <Text style={[styles.quickTileSub, { color: isDark ? '#94A3B8' : '#64748B' }]}>{tr.noOutage}</Text>
                    </Pressable>

                    <Pressable
                        style={[
                            styles.quickTile,
                            {
                                backgroundColor: isDark ? '#111827' : '#FFFFFF',
                                borderColor: isDark ? '#1E293B' : '#E2E8F0',
                            },
                        ]}
                        onPress={() => notify('Meter Reading Self-Verify')}
                    >
                        <View style={[styles.quickTileIcon, { backgroundColor: isDark ? 'rgba(16, 185, 129, 0.12)' : '#ECFDF5' }]}>
                            <Ionicons name="checkmark-done-circle-outline" size={20} color="#059669" />
                        </View>
                        <Text style={[styles.quickTileTitle, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>{tr.meterCheck}</Text>
                        <Text style={[styles.quickTileSub, { color: isDark ? '#94A3B8' : '#64748B' }]}>{tr.meterVerify}</Text>
                    </Pressable>
                </View>

                {/* 6. GRID TELEMETRY STABILITY FEED */}
                <LiveGridWave frequency="50.02 Hz" voltage="231.8 V" />

                {/* 7. AI ADVISORY CALLOUT */}
                <Pressable
                    style={[
                        styles.aiAdvisoryCard,
                        {
                            backgroundColor: isDark ? '#111827' : '#FFFFFF',
                            borderColor: isDark ? 'rgba(59, 130, 246, 0.3)' : '#DBEAFE',
                        },
                    ]}
                    onPress={() => navigation?.navigate?.('Insights')}
                >
                    <View style={[styles.aiIconBadge, { backgroundColor: isDark ? 'rgba(59, 130, 246, 0.15)' : '#EFF6FF' }]}>
                        <Ionicons name="sparkles" size={18} color={isDark ? '#60A5FA' : '#1E40AF'} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                            <Text style={[styles.aiAdvisoryTitle, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                                AI Consumption Advisory
                            </Text>
                            <View style={[styles.newBadge, { backgroundColor: isDark ? '#2563EB' : '#1E40AF' }]}>
                                <Text style={styles.newBadgeText}>3 New</Text>
                            </View>
                        </View>
                        <Text style={[styles.aiAdvisorySub, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                            Save up to ₹320 this cycle with 2 off-peak adjustments
                        </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={isDark ? '#94A3B8' : '#64748B'} />
                </Pressable>

                {/* 8. RECENT ACTIVITY & ALERTS */}
                <View style={styles.sectionHeaderRow}>
                    <Text style={[styles.sectionHeading, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                        {tr.recentActivity}
                    </Text>
                    <Pressable onPress={() => navigation?.navigate?.('Bills')}>
                        <Text style={[styles.sectionLink, { color: isDark ? '#60A5FA' : '#1E40AF' }]}>
                            {tr.viewAll}
                        </Text>
                    </Pressable>
                </View>

                {/* Alert 1 */}
                <View
                    style={[
                        styles.activityCard,
                        {
                            backgroundColor: isDark ? '#111827' : '#FFFFFF',
                            borderColor: isDark ? '#1E293B' : '#E2E8F0',
                        },
                    ]}
                >
                    <View style={[styles.activityIconWrap, { backgroundColor: isDark ? 'rgba(245, 158, 11, 0.12)' : '#FEF3C7' }]}>
                        <Ionicons name="warning-outline" size={17} color="#D97706" />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={[styles.activityTitle, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                            {tr.tariffAlert}
                        </Text>
                        <Text style={[styles.activitySub, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                            {tr.tariffMessage}
                        </Text>
                    </View>
                    <Text style={[styles.activityTime, { color: isDark ? '#94A3B8' : '#64748B' }]}>26 Sep</Text>
                </View>

                {/* Alert 2 */}
                <View
                    style={[
                        styles.activityCard,
                        {
                            backgroundColor: isDark ? '#111827' : '#FFFFFF',
                            borderColor: isDark ? '#1E293B' : '#E2E8F0',
                        },
                    ]}
                >
                    <View style={[styles.activityIconWrap, { backgroundColor: isDark ? 'rgba(16, 185, 129, 0.12)' : '#ECFDF5' }]}>
                        <Ionicons name="checkmark-circle-outline" size={17} color="#059669" />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={[styles.activityTitle, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                            {tr.billPaid}
                        </Text>
                        <Text style={[styles.activitySub, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                            {tr.paidMessage}
                        </Text>
                    </View>
                    <Text style={[styles.activityStatusPill, { color: '#059669' }]}>
                        {tr.success}
                    </Text>
                </View>

                {/* Security Footer */}
                <View style={styles.footerNote}>
                    <Ionicons name="shield-checkmark-outline" size={15} color={isDark ? '#64748B' : '#94A3B8'} />
                    <Text style={[styles.footerText, { color: isDark ? '#64748B' : '#94A3B8' }]}>
                        {tr.footer}
                    </Text>
                </View>
            </ScrollView>

            <NotificationsModal
                visible={isNotifModalVisible}
                initialFilter={notifFilter}
                onClose={() => setIsNotifModalVisible(false)}
                onPayAction={() => navigation.navigate('Bills')}
            />

            <CalculatorModal
                visible={isCalcModalVisible}
                onClose={() => setIsCalcModalVisible(false)}
            />

            <ConnectionsModal
                visible={isConnModalVisible}
                userId={currentUser?.id || 'usr_biswajit'}
                onClose={() => setIsConnModalVisible(false)}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
    },
    content: {
        paddingHorizontal: 16,
        paddingBottom: 32,
    },
    topbar: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        marginBottom: 16,
        gap: 12,
    },
    avatarButton: {
        width: 38,
        height: 38,
        borderRadius: 19,
        borderWidth: 1.5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        fontSize: 14,
        fontWeight: '800',
    },
    topInfo: {
        flex: 1,
    },
    greetingText: {
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: -0.3,
    },
    consumerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 2,
    },
    consumerNumber: {
        fontSize: 11,
        fontWeight: '500',
    },
    discomPill: {
        paddingHorizontal: 6,
        paddingVertical: 1.5,
        borderRadius: 6,
    },
    discomPillText: {
        fontSize: 9,
        fontWeight: '700',
    },
    topActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    langChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: 1,
    },
    langChipText: {
        fontSize: 11,
        fontWeight: '700',
    },
    iconButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    notifBadge: {
        width: 7,
        height: 7,
        borderRadius: 3.5,
        backgroundColor: '#EF4444',
        position: 'absolute',
        top: 8,
        right: 8,
    },
    heroBillCard: {
        borderRadius: 20,
        padding: 18,
        borderWidth: 1,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    billHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    tagBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    tagBadgeText: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
    dueBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    dueBadgeText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#D97706',
    },
    amountSection: {
        marginBottom: 14,
    },
    billLabel: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 0.8,
        marginBottom: 4,
    },
    amountRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 6,
    },
    billAmount: {
        fontSize: 34,
        fontWeight: '900',
        letterSpacing: -1,
    },
    rebateNote: {
        fontSize: 11,
        fontWeight: '600',
    },
    dueDateText: {
        fontSize: 12,
        marginTop: 4,
    },
    billMetricsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        marginBottom: 16,
    },
    billMetricItem: {
        flex: 1,
        alignItems: 'center',
    },
    billMetricLabel: {
        fontSize: 10,
        fontWeight: '500',
        marginBottom: 3,
    },
    billMetricValue: {
        fontSize: 15,
        fontWeight: '800',
    },
    metricUnit: {
        fontSize: 10,
        fontWeight: '600',
    },
    billMetricSub: {
        fontSize: 10,
        fontWeight: '700',
        marginTop: 2,
    },
    billMetricDivider: {
        width: 1,
        height: 26,
    },
    billActionsRow: {
        flexDirection: 'row',
        gap: 10,
    },
    primaryPayBtn: {
        flex: 1.3,
        height: 44,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
    },
    primaryPayBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },
    secondaryBtn: {
        flex: 1,
        height: 44,
        borderRadius: 12,
        borderWidth: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
    },
    secondaryBtnText: {
        fontSize: 12,
        fontWeight: '700',
    },
    scanBanner: {
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        marginBottom: 18,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 6,
        elevation: 1,
    },
    scanLeft: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        marginBottom: 12,
    },
    scanIconWrap: {
        width: 40,
        height: 40,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    scanHeaderTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    scanTitle: {
        fontSize: 14,
        fontWeight: '700',
    },
    fastAiPill: {
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 6,
    },
    fastAiText: {
        fontSize: 9,
        fontWeight: '800',
        letterSpacing: 0.5,
    },
    scanDescription: {
        fontSize: 12,
        lineHeight: 16,
        marginTop: 3,
    },
    scanActionsRow: {
        flexDirection: 'row',
        gap: 10,
    },
    scanActionBtn: {
        flex: 1,
        height: 38,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
    },
    scanActionBtnText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
    },
    scanActionBtnSecondary: {
        flex: 1,
        height: 38,
        borderRadius: 10,
        borderWidth: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
    },
    scanActionBtnSecondaryText: {
        fontSize: 12,
        fontWeight: '700',
    },
    sectionHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
        marginTop: 6,
    },
    sectionHeading: {
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: -0.2,
    },
    sectionLink: {
        fontSize: 12,
        fontWeight: '700',
    },
    quickGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 18,
    },
    quickTile: {
        width: '48.3%',
        padding: 14,
        borderRadius: 14,
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 5,
        elevation: 1,
    },
    quickTileIcon: {
        width: 36,
        height: 36,
        borderRadius: 9,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 10,
    },
    quickTileTitle: {
        fontSize: 13,
        fontWeight: '700',
    },
    quickTileSub: {
        fontSize: 11,
        marginTop: 2,
    },
    aiAdvisoryCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        borderRadius: 14,
        borderWidth: 1,
        marginBottom: 18,
        gap: 12,
    },
    aiIconBadge: {
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    aiAdvisoryTitle: {
        fontSize: 13,
        fontWeight: '700',
    },
    newBadge: {
        paddingHorizontal: 6,
        paddingVertical: 1.5,
        borderRadius: 6,
    },
    newBadgeText: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '800',
    },
    aiAdvisorySub: {
        fontSize: 11,
        marginTop: 2,
    },
    activityCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        marginBottom: 10,
        gap: 10,
    },
    activityIconWrap: {
        width: 34,
        height: 34,
        borderRadius: 17,
        alignItems: 'center',
        justifyContent: 'center',
    },
    activityTitle: {
        fontSize: 12,
        fontWeight: '700',
    },
    activitySub: {
        fontSize: 11,
        marginTop: 2,
    },
    activityTime: {
        fontSize: 11,
        fontWeight: '600',
    },
    activityStatusPill: {
        fontSize: 11,
        fontWeight: '700',
    },
    footerNote: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        marginTop: 14,
    },
    footerText: {
        fontSize: 11,
        fontWeight: '500',
    },
});
