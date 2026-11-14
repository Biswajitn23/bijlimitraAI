
import React from 'react';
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
import colors from '../../theme/colors';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { NotificationsModal, CalculatorModal, ConnectionsModal, OfflineStatusBanner } from '../../components/FeatureModals';
import { useTheme } from '../../context/ThemeContext';
import { AnimatedElectricMeter, LiveGridWave, FloatingElectricSpark } from '../../components/EnergyGraphics';

const homeTranslations = {
    English: {
        greeting: 'Namaste, Rajesh!',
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
        greeting: 'नमस्ते, राजेश!',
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
        greeting: 'ନମସ୍କାର, ରାଜେଶ!',
        meterActive: 'ମିଟର ଚାଲୁ ଅଛି',
        currentBill: 'ବର୍ତ୍ତମାନର ବକେୟା ବିଲ୍',
        daysLeft: '5 ଦିନ ବାକି',
        dueDate: 'ଶେଷ ତାରିଖ',
        billingCycle: 'ବିଲିଂ ଅବଧି',
        dailyAverage: 'ଦୈନିକ ହାରାହାରି',
        unitsDay: 'ୟୁନିଟ୍/ଦିନ',
        lower: '8% କମ୍',
        payNow: 'UPI ମାଧ୍ୟମରେ ପେମେଣ୍ଟ',
        breakdown: 'AI ବିଲ୍ ବିବରଣୀ',
        scanUpload: 'ବିଲ୍ ସ୍କାନ୍ ଏବଂ ଅପଲୋଡ୍',
        scanDescription: 'ବିଜୁଳିମିତ୍ରକୁ ଆପଣଙ୍କ ମିଟର ରିଡିଂ, ଟାରିଫ୍ ସ୍ଲାବ୍ ଏବଂ ବିଲ୍ ବିବରଣୀ ପଢ଼ିବାକୁ ଦିଅନ୍ତୁ।',
        takePhoto: 'ଫଟୋ ନିଅନ୍ତୁ',
        uploadPdf: 'PDF ଅପଲୋଡ୍',
        quickServices: 'ତ୍ୱରିତ ସେବା',
        selfCare: 'TPCODL ସେଲ୍ଫ୍-କେୟାର',
        tariff: 'ଟାରିଫ୍ ସ୍ଲାବ୍',
        currentSlab: 'ବର୍ତ୍ତମାନ: ସ୍ଲାବ୍ 3',
        solar: 'ସୋଲାର୍ କାଲକୁଲେଟର୍',
        solarSave: '60% ପର୍ଯ୍ୟନ୍ତ ସଞ୍ଚୟ',
        outage: 'ବିଦ୍ୟୁତ୍ ବିଭ୍ରାଟ ସୂଚନା',
        noOutage: 'କୌଣସି ବିଦ୍ୟୁତ୍ କାଟ୍ ନାହିଁ',
        meterCheck: 'ମିଟର ଯାଞ୍ଚ',
        meterVerify: 'OCR ଯାଞ୍ଚ',
        recentActivity: 'ସାମ୍ପ୍ରତିକ କାର୍ଯ୍ୟକଳାପ ଏବଂ ସତର୍କତା',
        viewAll: 'ସବୁ ଦେଖନ୍ତୁ',
        tariffAlert: 'ଟାରିଫ୍ ସ୍ଲାବ୍ ସତର୍କତା',
        tariffMessage: '300 ୟୁନିଟ୍ ପରେ ଆପଣ ସ୍ଲାବ୍ 3 (₹6.20/ୟୁନିଟ୍) ରେ ପହଞ୍ଚିଛନ୍ତି।',
        billPaid: 'ବିଲ୍ ପୈଠ ହୋଇଛି · ₹2,690.00',
        paidMessage: '20 Sep 2026 ରେ PhonePe ମାଧ୍ୟମରେ ପୈଠ ହୋଇଛି। ରସିଦ ଉପଲବ୍ଧ।',
        success: 'ସଫଳ',
        footer: 'ନମୁନା ତଥ୍ୟ · ଆପଣଙ୍କ ବିଦ୍ୟୁତ୍ ପ୍ରଦାନକାରୀଙ୍କ ସହ ବିଲ୍ ଯାଞ୍ଚ କରନ୍ତୁ',
        active: 'ସକ୍ରିୟ',
        consumer: 'ଉପଭୋକ୍ତା ID',
    },
};

function SectionTitle({ title, action, onPress }) {
    return (
        <View style={s.sectionHead}>
            <Text style={s.sectionTitle}>{title}</Text>
            {action ? (
                <Pressable onPress={onPress}>
                    <Text style={s.actionText}>{action}</Text>
                </Pressable>
            ) : null}
        </View>
    );
}

function Pill({ children, bg = colors.surfaceAlt, color = colors.text }) {
    return (
        <View style={[s.pill, { backgroundColor: bg }]}>
            <Text style={[s.pillText, { color }]}>{children}</Text>
        </View>
    );
}

function QuickCard({ icon, title, subtitle, tint = colors.surfaceAlt, onPress }) {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                s.quickCard,
                pressed && { opacity: 0.75 },
            ]}
        >
            <View style={[s.quickIcon, { backgroundColor: tint }]}>
                <Ionicons name={icon} size={21} color={colors.primary} />
            </View>
            <Text style={s.quickTitle}>{title}</Text>
            <Text style={s.quickSub}>{subtitle}</Text>
        </Pressable>
    );
}

export default function HomeScreen({ navigation }) {
    const { language, setLanguage } = useLanguage();
    const { currentUser, userSpecificData } = useAuth();
    const { colors: themeColors, isDark } = useTheme();
    const [isNotifModalVisible, setIsNotifModalVisible] = React.useState(false);
    const [isCalcModalVisible, setIsCalcModalVisible] = React.useState(false);
    const [isConnModalVisible, setIsConnModalVisible] = React.useState(false);
    const [notifFilter, setNotifFilter] = React.useState("all");

    const firstName = currentUser?.name ? currentUser.name.split(" ")[0] : "Consumer";
    const userGreeting =
        language === "Odia"
            ? `ନମସ୍କାର, ${firstName}!`
            : language === "Hindi"
            ? `नमस्ते, ${firstName}!`
            : `Namaste, ${firstName}!`;

    const tr = homeTranslations[language] || homeTranslations.English;

    const notify = (title) =>
        Alert.alert(
            title,
            'This frontend preview uses sample data. This feature will be connected later.'
        );

    const languages = [
        { label: 'English', value: 'English' },
        { label: 'हिन्दी', value: 'Hindi' },
        { label: 'ଓଡ଼ିଆ', value: 'Odia' },
    ];

    return (
        <SafeAreaView style={s.root} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={s.content}
            >
                {/* TOP BAR */}
                <View style={s.topbar}>
                    <View style={s.brandMark}>
                        <Ionicons name="flash" size={19} color="#fff" />
                    </View>

                    <View style={{ flex: 1 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}><Text style={s.brand}>BijliMitra AI</Text><FloatingElectricSpark size={16} color={isDark ? '#38BDF8' : '#F59E0B'} /></View>
                        <Text style={s.brandSub}>SMART ENERGY COMPANION</Text>
                    </View>

                    <Pressable
                        style={s.topIcon}
                        onPress={() => { setNotifFilter("all"); setIsNotifModalVisible(true); }}
                    >
                        <Ionicons
                            name="notifications-outline"
                            size={22}
                            color={colors.text}
                        />
                    </Pressable>

                    <Pressable style={s.avatar} onPress={() => navigation.navigate("Profile")}>
                        <Text style={{ fontSize: 13, fontWeight: "700", color: colors.primary }}>
                            {currentUser?.avatar || "BM"}
                        </Text>
                    </Pressable>
                </View>

                {/* GREETING */}
                <View style={s.greetingRow}>
                    <View style={{ flex: 1 }}>
                        <Text style={s.greeting}>
                            {userGreeting}{' '}
                            <Text style={{ color: colors.secondary }}>👋</Text>
                        </Text>
                        <Pressable onPress={() => setIsConnModalVisible(true)} style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                            <Text style={s.consumer}>
                                {tr.consumer}: {currentUser?.consumerNumber || "10084729104"}
                            </Text>
                            <View style={{ backgroundColor: "#EFF6FF", paddingHorizontal: 6, paddingVertical: 1, borderRadius: 4 }}>
                                <Text style={{ fontSize: 9, fontWeight: "700", color: colors.primary }}>Manage ▾</Text>
                            </View>
                        </Pressable>
                    </View>

                    <Pill bg={colors.successSoft} color={colors.success}>
                        ● {tr.meterActive}
                    </Pill>
                </View>

                <OfflineStatusBanner />

                {/* GLOBAL LANGUAGE SELECTOR */}
                <View style={s.languageRow}>
                    {languages.map((item) => (
                        <Pressable
                            key={item.value}
                            onPress={() => setLanguage(item.value)}
                            style={[
                                s.languageChip,
                                language === item.value && s.languageActive,
                            ]}
                        >
                            <Text
                                style={[
                                    s.languageText,
                                    language === item.value && { color: '#fff' },
                                ]}
                            >
                                {item.label}
                            </Text>
                        </Pressable>
                    ))}
                </View>

                {/* CURRENT BILL */}
                <View style={s.billCard}>
                    <View style={s.billTop}>
                        <View style={s.billTopLeft}>
                            <Ionicons name="flash" size={17} color="#fff" />
                            <Text style={s.billTopText}> {(currentUser?.discom?.split(" ")[0] || "TPCODL") + " " + (currentUser?.tariffCategory || "DOMESTIC LT")}</Text>
                        </View>

                        <Pill bg="#E7F7E9" color={colors.success}>
                            ● {tr.active}
                        </Pill>
                    </View>

                    <View style={s.billBody}>
                        <View style={s.dueRow}>
                            <Text style={s.eyebrow}>{tr.currentBill}</Text>
                            <Pill bg="#FFE2DC" color={colors.primary}>
                                ◷ {tr.daysLeft}
                            </Pill>
                        </View>

                        <Text style={s.amount}>
                            {userSpecificData?.stats?.currentMonthAmount || "₹1,248.00"}
                        </Text>

                        <Text style={s.dueDate}>
                            {tr.dueDate}: 19 Nov 2026
                        </Text>

                        <View style={s.usageBox}>
                            <View>
                                <Text style={s.smallLabel}>{tr.billingCycle}</Text>
                                <Text style={s.usageValue}>01 Oct – 31 Oct 2026</Text>
                            </View>

                            <View style={{ alignItems: 'flex-end' }}>
                                <Text style={s.kwh}>
                                    {userSpecificData?.stats?.currentMonthUnits || 240} <Text style={s.smallLabel}>kWh</Text>
                                </Text>
                                <Text style={s.usageDown}>↘ {tr.lower}</Text>
                            </View>
                        </View>

                        <View style={s.dailyRow}>
                            <Text style={s.dailyText}>
                                ▥ {tr.dailyAverage}: 10.4 {tr.unitsDay}
                            </Text>
                            <View style={s.spark}>
                                <View style={s.sparkLine} />
                            </View>
                        </View>

                        <Pressable
                            style={s.payButton}
                            onPress={() => notify('Pay bill')}
                        >
                            <Ionicons name="wallet-outline" size={20} color="#fff" />
                            <Text style={s.payText}>{tr.payNow}</Text>
                            <Text style={s.payBadge}>GPay · PhonePe</Text>
                        </Pressable>

                        <Pressable
                            style={s.breakdownButton}
                            onPress={() => notify('AI Bill Breakdown')}
                        >
                            <Ionicons name="sparkles" size={18} color={colors.primary} />
                            <Text style={s.breakdownText}>{tr.breakdown}</Text>
                            <Ionicons name="arrow-forward" size={18} color={colors.text} />
                        </Pressable>
                    </View>
                </View>

                {/* LIVE SMART METER ANIMATION GRAPHIC */}
                <AnimatedElectricMeter
                    consumerNumber={currentUser?.consumerNumber || "10084729104"}
                    reading={userSpecificData?.bills?.[0]?.currReading || 14788}
                    units={userSpecificData?.stats?.currentMonthUnits || 240}
                    status="ACTIVE · 50Hz"
                />

                {/* SCAN AND UPLOAD */}
                <View style={s.scanCard}>
                    <View style={s.scanIcon}>
                        <Ionicons name="scan-outline" size={28} color="#fff" />
                    </View>

                    <View style={{ flex: 1 }}>
                        <View style={s.scanTitleRow}>
                            <Text style={s.scanTitle}>{tr.scanUpload}</Text>
                            <Pill bg={colors.primary} color="#fff">FAST AI</Pill>
                        </View>

                        <Text style={s.scanDescription}>
                            {tr.scanDescription}
                        </Text>

                        <View style={s.scanActions}>
                            <Pressable
                                style={s.cameraButton}
                                onPress={() => notify('Take Photo')}
                            >
                                <Ionicons name="camera-outline" size={16} color="#fff" />
                                <Text style={s.cameraText}>{tr.takePhoto}</Text>
                            </Pressable>

                            <Pressable
                                style={s.uploadButton}
                                onPress={() => notify('Upload PDF')}
                            >
                                <Ionicons
                                    name="document-attach-outline"
                                    size={16}
                                    color={colors.text}
                                />
                                <Text style={s.uploadText}>{tr.uploadPdf}</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>

                {/* QUICK SERVICES */}
                <SectionTitle
                    title={tr.quickServices}
                    action={tr.selfCare}
                    onPress={() => notify('Self-care services')}
                />

                <View style={s.quickGrid}>
                    <QuickCard
                        icon="speedometer-outline"
                        title={tr.tariff}
                        subtitle={tr.currentSlab}
                        onPress={() => setIsCalcModalVisible(true)}
                    />

                    <QuickCard
                        icon="sunny-outline"
                        title={tr.solar}
                        subtitle={tr.solarSave}
                        tint="#FFE0D7"
                        onPress={() => setIsCalcModalVisible(true)}
                    />

                    <QuickCard
                        icon="flash-off-outline"
                        title={tr.outage}
                        subtitle={tr.noOutage}
                        onPress={() => { setNotifFilter("outage"); setIsNotifModalVisible(true); }}
                    />

                    <QuickCard
                        icon="qr-code-outline"
                        title={tr.meterCheck}
                        subtitle={tr.meterVerify}
                        onPress={() => notify('Meter Check')}
                    />
                </View>

                {/* LIVE GRID TELEMETRY ANIMATION */}
                <LiveGridWave frequency="50.02 Hz" voltage="231.8 V" />

                {/* AI RECOMMENDATIONS CALLOUT BANNER */}
                <Pressable
                    style={{
                        backgroundColor: '#FFF1F2',
                        borderRadius: 14,
                        padding: 14,
                        marginTop: 14,
                        marginBottom: 6,
                        borderWidth: 1,
                        borderColor: '#FECDD3',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 12,
                    }}
                    onPress={() => navigation?.navigate?.('Insights')}
                >
                    <View
                        style={{
                            width: 38,
                            height: 38,
                            borderRadius: 19,
                            backgroundColor: colors.primary,
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <Ionicons name="sparkles" size={20} color="#fff" />
                    </View>
                    <View style={{ flex: 1 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                            <Text style={{ fontSize: 13, fontWeight: '800', color: colors.primary }}>
                                AI Recommendations & Anomalies
                            </Text>
                            <View style={{ backgroundColor: colors.primary, paddingHorizontal: 6, paddingVertical: 1, borderRadius: 8 }}>
                                <Text style={{ color: '#fff', fontSize: 10, fontWeight: '800' }}>3 New</Text>
                            </View>
                        </View>
                        <Text style={{ fontSize: 11, color: colors.muted, marginTop: 2 }}>
                            Weekend surge detected · Save up to ₹2,520/mo
                        </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={colors.primary} />
                </Pressable>

                {/* RECENT ACTIVITY */}
                <SectionTitle
                    title={tr.recentActivity}
                    action={tr.viewAll}
                    onPress={() => navigation?.navigate?.('Bills')}
                />

                <View style={s.alertCard}>
                    <View
                        style={[
                            s.alertStripe,
                            { backgroundColor: colors.secondary },
                        ]}
                    />

                    <View style={s.alertIcon}>
                        <Ionicons
                            name="warning-outline"
                            size={19}
                            color={colors.secondary}
                        />
                    </View>

                    <View style={{ flex: 1 }}>
                        <Text style={s.alertTitle}>{tr.tariffAlert}</Text>
                        <Text style={s.alertBody}>
                            {tr.tariffMessage}
                        </Text>
                    </View>

                    <Text style={s.alertDate}>26 Sep</Text>
                </View>

                <View style={s.alertCard}>
                    <View
                        style={[
                            s.alertStripe,
                            { backgroundColor: colors.success },
                        ]}
                    />

                    <View
                        style={[
                            s.alertIcon,
                            { backgroundColor: colors.successSoft },
                        ]}
                    >
                        <Ionicons
                            name="checkmark-circle-outline"
                            size={19}
                            color={colors.success}
                        />
                    </View>

                    <View style={{ flex: 1 }}>
                        <Text style={s.alertTitle}>{tr.billPaid}</Text>
                        <Text style={s.alertBody}>{tr.paidMessage}</Text>
                    </View>

                    <Text
                        style={[
                            s.alertDate,
                            { color: colors.success },
                        ]}
                    >
                        {tr.success}
                    </Text>
                </View>

                {/* FOOTER */}
                <View style={s.footerNote}>
                    <Ionicons
                        name="shield-checkmark-outline"
                        size={17}
                        color={colors.muted}
                    />
                    <Text style={s.footerText}>{tr.footer}</Text>
                </View>
            </ScrollView>

            <NotificationsModal
                visible={isNotifModalVisible}
                initialFilter={notifFilter}
                onClose={() => setIsNotifModalVisible(false)}
                onPayAction={() => navigation.navigate("Bills")}
            />

            <CalculatorModal
                visible={isCalcModalVisible}
                onClose={() => setIsCalcModalVisible(false)}
            />

            <ConnectionsModal
                visible={isConnModalVisible}
                userId={currentUser?.id || "usr_biswajit"}
                onClose={() => setIsConnModalVisible(false)}
            />
        </SafeAreaView>
    );
}

// -------------------- STYLES --------------------

const s = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        paddingHorizontal: 16,
        paddingBottom: 28,
    },
    topbar: {
        height: 62,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        marginBottom: 16,
    },
    brandMark: {
        width: 34,
        height: 34,
        borderRadius: 11,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    brand: {
        fontSize: 19,
        fontWeight: '800',
        color: colors.primary,
        letterSpacing: -0.4,
    },
    brandSub: {
        fontSize: 8,
        fontWeight: '700',
        letterSpacing: 1.1,
        color: colors.muted,
        marginTop: 1,
    },
    topIcon: {
        padding: 8,
    },
    avatar: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: '#FBE2DE',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E9B6AE',
    },
    greetingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 13,
    },
    greeting: {
        fontSize: 21,
        fontWeight: '800',
        color: colors.text,
    },
    consumer: {
        fontSize: 11,
        color: colors.muted,
        marginTop: 5,
        fontWeight: '600',
    },
    languageRow: {
        flexDirection: 'row',
        gap: 7,
        marginBottom: 15,
        flexWrap: 'wrap',
    },
    languageChip: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 22,
        backgroundColor: '#ECEEF0',
    },
    languageActive: {
        backgroundColor: colors.primary,
    },
    languageText: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.text,
    },
    pill: {
        paddingHorizontal: 9,
        paddingVertical: 5,
        borderRadius: 20,
        alignSelf: 'flex-start',
    },
    pillText: {
        fontSize: 10,
        fontWeight: '700',
    },
    billCard: {
        backgroundColor: '#fff',
        borderRadius: 19,
        overflow: 'hidden',
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.07,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
        marginBottom: 16,
    },
    billTop: {
        backgroundColor: colors.primary,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingVertical: 11,
    },
    billTopLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    billTopText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '800',
        letterSpacing: 0.3,
    },
    billBody: {
        padding: 16,
    },
    dueRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    eyebrow: {
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 0.8,
        color: colors.muted,
    },
    amount: {
        fontSize: 37,
        fontWeight: '900',
        letterSpacing: -1.5,
        color: colors.text,
        marginTop: 1,
    },
    decimal: {
        fontSize: 25,
        fontWeight: '800',
    },
    dueDate: {
        fontSize: 11,
        color: colors.primary,
        fontWeight: '700',
        textAlign: 'right',
        marginTop: -3,
    },
    usageBox: {
        backgroundColor: colors.surfaceAlt,
        borderRadius: 13,
        padding: 13,
        marginTop: 14,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    smallLabel: {
        fontSize: 10,
        color: colors.muted,
    },
    usageValue: {
        fontSize: 13,
        color: colors.text,
        fontWeight: '600',
        marginTop: 3,
    },
    kwh: {
        fontSize: 21,
        fontWeight: '800',
        color: colors.text,
    },
    usageDown: {
        fontSize: 10,
        color: colors.success,
        fontWeight: '700',
        marginTop: 2,
    },
    dailyRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 15,
        marginBottom: 15,
    },
    dailyText: {
        fontSize: 11,
        color: colors.muted,
        fontWeight: '600',
    },
    spark: {
        width: 82,
        height: 24,
        justifyContent: 'center',
    },
    sparkLine: {
        height: 2,
        backgroundColor: colors.primary,
        borderRadius: 2,
        transform: [{ rotate: '-5deg' }],
    },
    payButton: {
        height: 49,
        backgroundColor: colors.primary,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        elevation: 2,
    },
    payText: {
        fontSize: 16,
        fontWeight: '800',
        color: '#fff',
    },
    payBadge: {
        fontSize: 9,
        color: '#fff',
        fontWeight: '700',
        backgroundColor: '#FFFFFF33',
        padding: 6,
        borderRadius: 12,
    },
    breakdownButton: {
        height: 43,
        backgroundColor: colors.surfaceAlt,
        borderRadius: 11,
        marginTop: 8,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        gap: 9,
    },
    breakdownText: {
        flex: 1,
        fontSize: 13,
        fontWeight: '700',
        color: colors.text,
    },
    scanCard: {
        backgroundColor: '#FFE0D7',
        borderRadius: 17,
        padding: 14,
        flexDirection: 'row',
        gap: 12,
        marginBottom: 21,
    },
    scanIcon: {
        width: 48,
        height: 48,
        borderRadius: 13,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    scanTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 7,
        flexWrap: 'wrap',
    },
    scanTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: colors.text,
    },
    scanDescription: {
        fontSize: 11,
        lineHeight: 16,
        color: '#654A45',
        marginTop: 4,
    },
    scanActions: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 10,
        flexWrap: 'wrap',
    },
    cameraButton: {
        backgroundColor: '#191C1E',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    cameraText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '700',
    },
    uploadButton: {
        backgroundColor: '#fff',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    uploadText: {
        color: colors.text,
        fontSize: 11,
        fontWeight: '700',
    },
    sectionHead: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 11,
        marginTop: 2,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: colors.text,
        flexShrink: 1,
    },
    actionText: {
        fontSize: 10,
        color: colors.primary,
        fontWeight: '700',
    },
    quickGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 21,
    },
    quickCard: {
        width: '48.3%',
        backgroundColor: '#fff',
        borderRadius: 14,
        padding: 13,
        minHeight: 112,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    quickIcon: {
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 9,
    },
    quickTitle: {
        fontSize: 13,
        fontWeight: '800',
        color: colors.text,
    },
    quickSub: {
        fontSize: 10,
        color: colors.muted,
        marginTop: 3,
    },
    alertCard: {
        backgroundColor: '#fff',
        borderRadius: 13,
        padding: 12,
        marginBottom: 9,
        flexDirection: 'row',
        gap: 10,
        alignItems: 'flex-start',
        overflow: 'hidden',
    },
    alertStripe: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 3,
    },
    alertIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#FFF0E5',
        alignItems: 'center',
        justifyContent: 'center',
    },
    alertTitle: {
        fontSize: 12,
        fontWeight: '800',
        color: colors.text,
    },
    alertBody: {
        fontSize: 10,
        color: colors.muted,
        lineHeight: 15,
        marginTop: 3,
    },
    alertDate: {
        fontSize: 9,
        fontWeight: '700',
        color: colors.primary,
    },
    footerNote: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        marginTop: 12,
        marginBottom: 6,
    },
    footerText: {
        fontSize: 9,
        color: colors.muted,
        flexShrink: 1,
    },
});
