import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Alert,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import colors from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export default function LoginScreen({ navigation }) {
    const { login, switchUser, users, authLoading } = useAuth();
    const { language, setLanguage, t } = useLanguage();

    const [identifier, setIdentifier] = useState('10084729104');
    const [password, setPassword] = useState('password123');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);

    // Language toggle
    const toggleLanguage = () => {
        if (language === 'English') setLanguage('Hindi');
        else if (language === 'Hindi') setLanguage('Odia');
        else setLanguage('English');
    };

    const handleLogin = async () => {
        if (!identifier.trim() || !password.trim()) {
            Alert.alert(t('login'), t('allFieldsRequired'));
            return;
        }

        const res = await login(identifier, password, rememberMe);
        if (!res.success) {
            Alert.alert(t('login'), res.error || t('invalidCredentials'));
        }
    };

    const handleQuickLogin = (user) => {
        setIdentifier(user.consumerNumber);
        setPassword(user.password);
        switchUser(user.id);
    };

    const handleBiometricAuth = () => {
        Alert.alert(
            'Biometric Authentication',
            'Face ID / Fingerprint verified successfully for Biswajit Sahoo.',
            [
                {
                    text: 'Continue',
                    onPress: () => switchUser('usr_biswajit'),
                },
            ]
        );
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Top Bar with Brand Badge & Language Selector */}
                    <View style={styles.topBar}>
                        <View style={styles.partnerBadge}>
                            <Ionicons name="flash" size={14} color="#D97706" />
                            <Text style={styles.partnerBadgeText}>Odisha DISCOMs</Text>
                        </View>

                        <TouchableOpacity
                            style={styles.langSelector}
                            onPress={toggleLanguage}
                            activeOpacity={0.7}
                        >
                            <Ionicons name="globe-outline" size={15} color={colors.primary} />
                            <Text style={styles.langText}>
                                {language === 'English' ? 'EN' : language === 'Hindi' ? 'हिन्दी' : 'ଓଡ଼ିଆ'}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Logo & Header */}
                    <View style={styles.header}>
                        <View style={styles.logoCircle}>
                            <Ionicons name="flash-outline" size={36} color="#FFFFFF" />
                        </View>
                        <Text style={styles.appTitle}>BijliMitra AI</Text>
                        <Text style={styles.subTitle}>
                            {language === 'Odia'
                                ? 'ବିଜୁଳିମିତ୍ର AI · ସ୍ମାର୍ଟ ବିଲ୍ ଓ ପରାମର୍ଶଦାତା'
                                : language === 'Hindi'
                                ? 'बिजलीमित्र AI · स्मार्ट बिल और AI सहायक'
                                : 'Electricity Self-Care & AI Bill Assistant'}
                        </Text>
                    </View>

                    {/* Login Card */}
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>{t('signIn')}</Text>
                        <Text style={styles.cardSubtitle}>{t('loginSubtitle')}</Text>

                        {/* Identifier Input */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>{t('consumerIdOrMobile')}</Text>
                            <View style={styles.inputWrapper}>
                                <Ionicons
                                    name="person-outline"
                                    size={18}
                                    color={colors.textSecondary}
                                    style={styles.inputIcon}
                                />
                                <TextInput
                                    style={styles.textInput}
                                    placeholder={t('consumerIdOrMobilePlaceholder')}
                                    placeholderTextColor="#9CA3AF"
                                    value={identifier}
                                    onChangeText={setIdentifier}
                                    autoCapitalize="none"
                                />
                                {identifier.length > 0 && (
                                    <TouchableOpacity onPress={() => setIdentifier('')}>
                                        <Ionicons name="close-circle" size={16} color="#9CA3AF" />
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>

                        {/* Password Input */}
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Text style={styles.inputLabel}>{t('password')}</Text>
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('ForgotPassword')}
                                >
                                    <Text style={styles.forgotText}>{t('forgotPassword')}</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={styles.inputWrapper}>
                                <Ionicons
                                    name="lock-closed-outline"
                                    size={18}
                                    color={colors.textSecondary}
                                    style={styles.inputIcon}
                                />
                                <TextInput
                                    style={styles.textInput}
                                    placeholder={t('passwordPlaceholder')}
                                    placeholderTextColor="#9CA3AF"
                                    secureTextEntry={!showPassword}
                                    value={password}
                                    onChangeText={setPassword}
                                />
                                <TouchableOpacity
                                    onPress={() => setShowPassword(!showPassword)}
                                    style={styles.eyeBtn}
                                >
                                    <Ionicons
                                        name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                                        size={18}
                                        color={colors.textSecondary}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Remember Me Checkbox */}
                        <TouchableOpacity
                            style={styles.rememberRow}
                            onPress={() => setRememberMe(!rememberMe)}
                            activeOpacity={0.7}
                        >
                            <View
                                style={[
                                    styles.checkbox,
                                    rememberMe && styles.checkboxActive,
                                ]}
                            >
                                {rememberMe && (
                                    <Ionicons name="checkmark" size={13} color="#FFFFFF" />
                                )}
                            </View>
                            <Text style={styles.rememberText}>{t('rememberMe')}</Text>
                        </TouchableOpacity>

                        {/* Main Login Button */}
                        <TouchableOpacity
                            style={styles.loginBtn}
                            onPress={handleLogin}
                            disabled={authLoading}
                            activeOpacity={0.8}
                        >
                            {authLoading ? (
                                <ActivityIndicator color="#FFFFFF" size="small" />
                            ) : (
                                <>
                                    <Text style={styles.loginBtnText}>{t('login')}</Text>
                                    <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
                                </>
                            )}
                        </TouchableOpacity>

                        {/* Biometric Quick Login */}
                        <TouchableOpacity
                            style={styles.bioBtn}
                            onPress={handleBiometricAuth}
                            activeOpacity={0.7}
                        >
                            <Ionicons name="finger-print-outline" size={20} color={colors.primary} />
                            <Text style={styles.bioBtnText}>
                                {language === 'Odia'
                                    ? 'ବାୟୋମେଟ୍ରିକ୍ ସହିତ ଲଗ୍ ଇନ୍ କରନ୍ତୁ'
                                    : language === 'Hindi'
                                    ? 'बायोमेट्रिक्स से लॉगिन करें'
                                    : 'Quick Login with Biometrics'}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Quick Demo Profiles (Multi-User Tester) */}
                    <View style={styles.demoBox}>
                        <View style={styles.demoHeader}>
                            <Ionicons name="people-outline" size={17} color={colors.primary} />
                            <Text style={styles.demoTitle}>{t('quickDemoLogin')}</Text>
                        </View>
                        <Text style={styles.demoDesc}>{t('demoProfiles')}</Text>

                        <View style={styles.demoList}>
                            {users.map((u) => (
                                <TouchableOpacity
                                    key={u.id}
                                    style={styles.demoCard}
                                    onPress={() => handleQuickLogin(u)}
                                    activeOpacity={0.75}
                                >
                                    <View style={styles.avatarPill}>
                                        <Text style={styles.avatarPillText}>{u.avatar}</Text>
                                    </View>
                                    <View style={{ flex: 1, marginLeft: 10 }}>
                                        <Text style={styles.demoName}>{u.name}</Text>
                                        <Text style={styles.demoMeta}>
                                            {u.consumerNumber} • {u.role}
                                        </Text>
                                    </View>
                                    <View style={styles.demoArrow}>
                                        <Ionicons name="chevron-forward" size={15} color={colors.primary} />
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Register Link */}
                    <View style={styles.registerPrompt}>
                        <Text style={styles.promptText}>{t('dontHaveAccount')}</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                            <Text style={styles.registerLink}> {t('registerNow')}</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Discom Support Notice */}
                    <View style={styles.footer}>
                        <Text style={styles.discomText}>
                            TP Central (TPCODL) • TP Western (TPWODL) • TP Southern (TPSODL) • TP Northern (TPNODL)
                        </Text>
                        <Text style={styles.secureText}>
                            🔒 256-Bit Encrypted Secure Consumer Portal
                        </Text>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    scrollContainer: {
        paddingHorizontal: 20,
        paddingBottom: 35,
        paddingTop: 10,
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    partnerBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FEF3C7',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#FDE68A',
        gap: 5,
    },
    partnerBadgeText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#92400E',
    },
    langSelector: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 11,
        paddingVertical: 5,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        gap: 6,
    },
    langText: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.primary,
    },
    header: {
        alignItems: 'center',
        marginBottom: 20,
    },
    logoCircle: {
        width: 68,
        height: 68,
        borderRadius: 34,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 6,
    },
    appTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: '#0F172A',
        letterSpacing: -0.4,
    },
    subTitle: {
        fontSize: 13,
        color: colors.textSecondary,
        marginTop: 4,
        textAlign: 'center',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
    },
    cardTitle: {
        fontSize: 19,
        fontWeight: '700',
        color: '#1E293B',
    },
    cardSubtitle: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 3,
        marginBottom: 16,
    },
    inputGroup: {
        marginBottom: 14,
    },
    labelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    inputLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#334155',
        marginBottom: 6,
    },
    forgotText: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.primary,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 10,
        paddingHorizontal: 12,
        height: 46,
    },
    inputIcon: {
        marginRight: 10,
    },
    textInput: {
        flex: 1,
        fontSize: 14,
        color: '#0F172A',
        paddingVertical: 0,
    },
    eyeBtn: {
        padding: 4,
    },
    rememberRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
        marginBottom: 18,
    },
    checkbox: {
        width: 18,
        height: 18,
        borderRadius: 4,
        borderWidth: 1.5,
        borderColor: '#94A3B8',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    checkboxActive: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    rememberText: {
        fontSize: 12,
        color: '#475569',
    },
    loginBtn: {
        backgroundColor: colors.primary,
        height: 46,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    loginBtnText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    bioBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#EFF6FF',
        borderWidth: 1,
        borderColor: '#BFDBFE',
        borderRadius: 10,
        height: 42,
        marginTop: 10,
        gap: 8,
    },
    bioBtnText: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.primary,
    },
    demoBox: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginTop: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    demoHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 7,
    },
    demoTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1E293B',
    },
    demoDesc: {
        fontSize: 11,
        color: colors.textSecondary,
        marginTop: 3,
        marginBottom: 12,
    },
    demoList: {
        gap: 8,
    },
    demoCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        padding: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    avatarPill: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: '#E0E7FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarPillText: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.primary,
    },
    demoName: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1E293B',
    },
    demoMeta: {
        fontSize: 11,
        color: colors.textSecondary,
        marginTop: 1,
    },
    demoArrow: {
        padding: 4,
    },
    registerPrompt: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 18,
    },
    promptText: {
        fontSize: 13,
        color: colors.textSecondary,
    },
    registerLink: {
        fontSize: 13,
        fontWeight: '700',
        color: colors.primary,
    },
    footer: {
        marginTop: 20,
        alignItems: 'center',
        paddingHorizontal: 10,
    },
    discomText: {
        fontSize: 10,
        color: '#94A3B8',
        textAlign: 'center',
        lineHeight: 14,
    },
    secureText: {
        fontSize: 11,
        color: '#64748B',
        marginTop: 6,
        fontWeight: '500',
    },
});

