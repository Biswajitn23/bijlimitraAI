import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import colors from '../../theme/colors';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { AnimatedEnergyPulse, FloatingElectricSpark } from '../../components/EnergyGraphics';

export default function LandingScreen({ navigation }) {
    const { colors, isDark } = useTheme();
    const { language, setLanguage } = useLanguage();
    const { switchUser } = useAuth();

    const toggleLanguage = () => {
        if (language === 'English') setLanguage('Hindi');
        else if (language === 'Hindi') setLanguage('Odia');
        else setLanguage('English');
    };

    const handleQuickDemo = () => {
        switchUser('usr_biswajit');
    };

    return (
        <SafeAreaView
            style={[
                styles.container,
                { backgroundColor: isDark ? '#0B0F19' : '#F8FAFC' },
            ]}
        >
            <StatusBar
                barStyle={isDark ? 'light-content' : 'dark-content'}
                backgroundColor={isDark ? '#0B0F19' : '#F8FAFC'}
            />

            {/* Top Bar with DISCOM partner chip and Language Selector */}
            <View style={styles.topBar}>
                <View
                    style={[
                        styles.partnerChip,
                        {
                            backgroundColor: isDark ? 'rgba(245, 158, 11, 0.15)' : '#FEF3C7',
                            borderColor: isDark ? 'rgba(245, 158, 11, 0.35)' : '#FDE68A',
                        },
                    ]}
                >
                    <Ionicons name="flash" size={12} color="#D97706" />
                    <Text style={styles.partnerChipText}>TPCODL · ODISHA</Text>
                </View>

                <TouchableOpacity
                    style={[
                        styles.langPill,
                        {
                            backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                            borderColor: isDark ? '#334155' : '#E2E8F0',
                        },
                    ]}
                    onPress={toggleLanguage}
                    activeOpacity={0.75}
                >
                    <Ionicons name="globe-outline" size={14} color={colors.primary} />
                    <Text style={[styles.langText, { color: colors.primary }]}>
                        {language === 'English' ? 'EN' : language === 'Hindi' ? 'हिन्दी' : 'ଓଡ଼ିଆ'}
                    </Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Hero Header */}
                <View style={styles.heroSection}>
                    <AnimatedEnergyPulse size={84} color="#F59E0B" pulseSpeed={1600}>
                        <View style={[styles.heroLogo, { backgroundColor: colors.primary }]}>
                            <Ionicons name="flash" size={42} color="#FFFFFF" />
                        </View>
                    </AnimatedEnergyPulse>

                    <View style={styles.brandTitleRow}>
                        <Text
                            style={[
                                styles.heroTitle,
                                { color: isDark ? '#F8FAFC' : '#0F172A' },
                            ]}
                        >
                            BijliMitra AI
                        </Text>
                        <FloatingElectricSpark size={20} color="#F59E0B" />
                    </View>

                    <Text style={styles.heroScript}>
                        ବିଜୁଳିମିତ୍ର AI · बिजलीमित्र AI
                    </Text>

                    <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
                        {language === 'Odia'
                            ? 'ଓଡ଼ିଶାର ପ୍ରଥମ AI ଚାଳିତ ବିଦ୍ୟୁତ୍ ବିଲ୍ ସେଲ୍ଫ୍-କେୟାର୍ ଓ ଶକ୍ତି ସଞ୍ଚୟ ଆପ୍'
                            : language === 'Hindi'
                            ? 'ओडिशा का पहला AI-संचालित बिजली बिल सेल्फ-केयर और ऊर्जा बचत ऐप'
                            : "Odisha's First AI-Powered Electricity Bill Self-Care & Energy Companion"}
                    </Text>
                </View>

                {/* Feature Highlights Grid */}
                <View style={styles.featuresGrid}>
                    {[
                        {
                            icon: 'scan-outline',
                            color: '#C62828',
                            title: language === 'Odia' ? 'AI OCR ବିଲ୍ ସ୍କାନର୍' : language === 'Hindi' ? 'AI OCR बिल स्कैनर' : 'Instant AI OCR Scanner',
                            sub: language === 'Odia' ? 'କାଗଜ ବିଲ୍ ଓ PDF ସ୍କାନ୍' : language === 'Hindi' ? 'कागजी बिल और PDF स्कैन' : 'Snap photo or upload PDF bills',
                        },
                        {
                            icon: 'speedometer-outline',
                            color: '#D97706',
                            title: language === 'Odia' ? 'ଟାରିଫ୍ ସ୍ଲାବ୍ ସୁରକ୍ଷା' : language === 'Hindi' ? 'टैरिफ स्लैब सुरक्षा' : 'OERC Slab Protection',
                            sub: language === 'Odia' ? 'ଅଧିକ ବିଲ୍‌ରୁ ରକ୍ଷା ପାଆନ୍ତୁ' : language === 'Hindi' ? 'भारी बिल से बचें' : 'Prevent expensive slab jumps',
                        },
                        {
                            icon: 'chatbubbles-outline',
                            color: '#0284C7',
                            title: language === 'Odia' ? '୨୪/୭ ବିଜୁଳି AI ସହାୟକ' : language === 'Hindi' ? '24/7 बिजली AI सहायक' : 'Multilingual Bijli AI',
                            sub: language === 'Odia' ? 'ଇଂରାଜୀ, ହିନ୍ଦୀ ଓ ଓଡ଼ିଆରେ' : language === 'Hindi' ? 'अंग्रेजी, हिन्दी और ओଡ଼ିଆ' : 'English, हिन्दी, ଓଡ଼ିଆ ready',
                        },
                        {
                            icon: 'sunny-outline',
                            color: '#16A34A',
                            title: language === 'Odia' ? 'ସୌର ଶକ୍ତି କାଲକୁଲେଟର୍' : language === 'Hindi' ? 'सोलर बचत कैलकुलेटर' : 'Solar PM Surya Ghar',
                            sub: language === 'Odia' ? '୭୦% ବିଲ୍ ସଞ୍ଚୟ କରନ୍ତୁ' : language === 'Hindi' ? '70% तक बिजली बिल बचत' : 'Calculate net-metering subsidy',
                        },
                    ].map((f, idx) => (
                        <View
                            key={idx}
                            style={[
                                styles.featureCard,
                                {
                                    backgroundColor: isDark ? '#111827' : '#FFFFFF',
                                    borderColor: isDark ? '#1E293B' : '#E2E8F0',
                                },
                            ]}
                        >
                            <View
                                style={[
                                    styles.featureIconWrap,
                                    { backgroundColor: `${f.color}15` },
                                ]}
                            >
                                <Ionicons name={f.icon} size={20} color={f.color} />
                            </View>
                            <Text
                                style={[
                                    styles.featureTitle,
                                    { color: isDark ? '#F8FAFC' : '#1E293B' },
                                ]}
                            >
                                {f.title}
                            </Text>
                            <Text style={styles.featureSub}>{f.sub}</Text>
                        </View>
                    ))}
                </View>

                {/* Main Action Buttons */}
                <View style={styles.actionGroup}>
                    {/* Primary: Register */}
                    <TouchableOpacity
                        style={[styles.primaryBtn, { backgroundColor: colors.primary }]}
                        onPress={() => navigation.navigate('Register')}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.primaryBtnText}>
                            {language === 'Odia'
                                ? 'ନୂଆ ଖାତା ଖୋଲନ୍ତୁ'
                                : language === 'Hindi'
                                ? 'नया खाता बनाएं'
                                : 'Get Started · Create Account'}
                        </Text>
                        <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
                    </TouchableOpacity>

                    {/* Secondary: Login */}
                    <TouchableOpacity
                        style={[
                            styles.secondaryBtn,
                            {
                                backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                                borderColor: isDark ? '#334155' : '#CBD5E1',
                            },
                        ]}
                        onPress={() => navigation.navigate('Login')}
                        activeOpacity={0.8}
                    >
                        <Ionicons name="log-in-outline" size={18} color={colors.primary} />
                        <Text
                            style={[
                                styles.secondaryBtnText,
                                { color: isDark ? '#F8FAFC' : '#1E293B' },
                            ]}
                        >
                            {language === 'Odia'
                                ? 'ପୂର୍ବ ଆକାଉଣ୍ଟରେ ଲଗ୍ ଇନ୍ କରନ୍ତୁ'
                                : language === 'Hindi'
                                ? 'पहले से मौजूद खाते में लॉगिन करें'
                                : 'Sign In with Consumer ID / Mobile'}
                        </Text>
                    </TouchableOpacity>

                    {/* Tertiary: Quick Demo Access (1-Tap Experience) */}
                    <TouchableOpacity
                        style={styles.demoPillBtn}
                        onPress={handleQuickDemo}
                        activeOpacity={0.7}
                    >
                        <Ionicons name="sparkles" size={14} color="#D97706" />
                        <Text style={styles.demoPillText}>
                            {language === 'Odia'
                                ? 'ଡେମୋ ଆକାଉଣ୍ଟ୍ ସହ ପରୀକ୍ଷା କରନ୍ତୁ (୧-ଟ୍ୟାପ୍)'
                                : language === 'Hindi'
                                ? 'डेमो अकाउंट से तुरंत टेस्ट करें (1-टैप)'
                                : 'Explore Live Demo Account (1-Tap Access)'}
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Footer Security Badge */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        Serving TP Central (TPCODL) • TP Western (TPWODL) • TP Southern (TPSODL) • TP Northern (TPNODL)
                    </Text>
                    <View style={styles.securityRow}>
                        <Ionicons name="shield-checkmark" size={12} color="#16A34A" />
                        <Text style={styles.securityText}>
                            256-Bit Encrypted · OERC Certified Data Engine · Helpline: 1912
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    partnerChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 16,
        borderWidth: 1,
        gap: 5,
    },
    partnerChipText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#D97706',
        letterSpacing: 0.5,
    },
    langPill: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 20,
        borderWidth: 1,
        gap: 6,
    },
    langText: {
        fontSize: 12,
        fontWeight: '800',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 35,
        paddingTop: 10,
    },
    heroSection: {
        alignItems: 'center',
        marginBottom: 24,
    },
    heroLogo: {
        width: 70,
        height: 70,
        borderRadius: 35,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#EF4444',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
        elevation: 8,
    },
    brandTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 14,
    },
    heroTitle: {
        fontSize: 28,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
    heroScript: {
        fontSize: 13,
        fontWeight: '700',
        color: '#64748B',
        marginTop: 2,
    },
    heroSubtitle: {
        fontSize: 13,
        textAlign: 'center',
        lineHeight: 18,
        marginTop: 8,
        paddingHorizontal: 16,
    },
    featuresGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 24,
    },
    featureCard: {
        width: '48.3%',
        padding: 12,
        borderRadius: 16,
        borderWidth: 1,
    },
    featureIconWrap: {
        width: 34,
        height: 34,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    featureTitle: {
        fontSize: 12,
        fontWeight: '800',
    },
    featureSub: {
        fontSize: 10,
        color: '#64748B',
        marginTop: 3,
        lineHeight: 14,
    },
    actionGroup: {
        gap: 12,
        marginTop: 4,
    },
    primaryBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 50,
        borderRadius: 14,
        gap: 8,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 4,
    },
    primaryBtnText: {
        fontSize: 15,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    secondaryBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 48,
        borderRadius: 14,
        borderWidth: 1.5,
        gap: 8,
    },
    secondaryBtnText: {
        fontSize: 14,
        fontWeight: '700',
    },
    demoPillBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 20,
        backgroundColor: '#FEF3C7',
        borderWidth: 1,
        borderColor: '#FDE68A',
        gap: 6,
        marginTop: 2,
    },
    demoPillText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#92400E',
    },
    footer: {
        alignItems: 'center',
        marginTop: 24,
        paddingHorizontal: 10,
    },
    footerText: {
        fontSize: 10,
        color: '#94A3B8',
        textAlign: 'center',
        lineHeight: 14,
    },
    securityRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        marginTop: 8,
    },
    securityText: {
        fontSize: 10,
        color: '#64748B',
        fontWeight: '600',
    },
});

