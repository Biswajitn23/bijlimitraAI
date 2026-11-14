import React, { useState, useEffect } from 'react';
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

export default function ForgotPasswordScreen({ navigation }) {
    const { forgotPassword, resetPassword, authLoading } = useAuth();
    const { language, t } = useLanguage();

    // Step state: 1 (Request), 2 (Verify OTP), 3 (Set New Password), 4 (Success)
    const [step, setStep] = useState(1);

    const [identifier, setIdentifier] = useState('10084729104');
    const [otp, setOtp] = useState('');
    const [maskedDestination, setMaskedDestination] = useState('');
    const [timer, setTimer] = useState(45);
    const [newPassword, setNewPassword] = useState('');
    const [confirmNewPassword, setConfirmNewPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        let interval = null;
        if (step === 2 && timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [step, timer]);

    // Step 1: Send OTP
    const handleSendOtp = async () => {
        if (!identifier.trim()) {
            Alert.alert(t('resetPasswordTitle'), 'Please enter your Consumer Number, Mobile or Email.');
            return;
        }

        const res = await forgotPassword(identifier.trim());
        if (res.success) {
            setMaskedDestination(res.destination);
            setStep(2);
            setTimer(45);
            Alert.alert(
                t('otpSentSuccess'),
                `A verification code has been dispatched to ${res.destination}. For demo testing, you can enter 123456.`
            );
        } else {
            Alert.alert(t('resetPasswordTitle'), res.error || 'Failed to find registered consumer.');
        }
    };

    // Step 2: Verify OTP
    const handleVerifyOtp = () => {
        if (otp.trim().length !== 6) {
            Alert.alert(t('resetPasswordTitle'), 'Please enter a valid 6-digit OTP.');
            return;
        }

        if (otp.trim() !== '123456') {
            Alert.alert(t('resetPasswordTitle'), t('invalidOtp'));
            return;
        }

        setStep(3);
    };

    // Step 3: Set New Password
    const handleResetPassword = async () => {
        if (!newPassword || newPassword.length < 6) {
            Alert.alert(t('resetPasswordTitle'), t('passwordTooShort'));
            return;
        }

        if (newPassword !== confirmNewPassword) {
            Alert.alert(t('resetPasswordTitle'), t('passwordsDoNotMatch'));
            return;
        }

        const res = await resetPassword(identifier.trim(), otp.trim(), newPassword.trim());
        if (res.success) {
            setStep(4);
        } else {
            Alert.alert(t('resetPasswordTitle'), res.error || 'Failed to update password.');
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={{ flex: 1 }}
            >
                {/* Header Bar */}
                <View style={styles.headerBar}>
                    <TouchableOpacity
                        style={styles.backBtn}
                        onPress={() => (step > 1 && step < 4 ? setStep(step - 1) : navigation.goBack())}
                        activeOpacity={0.7}
                    >
                        <Ionicons name="arrow-back" size={20} color="#1E293B" />
                    </TouchableOpacity>
                    <Text style={styles.headerBarTitle}>{t('resetPasswordTitle')}</Text>
                    <View style={{ width: 36 }} />
                </View>

                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Progress Step Indicator */}
                    <View style={styles.stepIndicator}>
                        {[1, 2, 3].map((s) => (
                            <React.Fragment key={s}>
                                <View
                                    style={[
                                        styles.stepCircle,
                                        step >= s && styles.stepCircleActive,
                                    ]}
                                >
                                    {step > s ? (
                                        <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                                    ) : (
                                        <Text
                                            style={[
                                                styles.stepNumber,
                                                step >= s && styles.stepNumberActive,
                                            ]}
                                        >
                                            {s}
                                        </Text>
                                    )}
                                </View>
                                {s < 3 && (
                                    <View
                                        style={[
                                            styles.stepLine,
                                            step > s && styles.stepLineActive,
                                        ]}
                                    />
                                )}
                            </React.Fragment>
                        ))}
                    </View>

                    {/* STEP 1: Enter Identifier */}
                    {step === 1 && (
                        <View style={styles.card}>
                            <View style={styles.iconCircle}>
                                <Ionicons name="key-outline" size={30} color={colors.primary} />
                            </View>
                            <Text style={styles.cardTitle}>{t('resetPasswordTitle')}</Text>
                            <Text style={styles.cardSubtitle}>{t('resetPasswordSubtitle')}</Text>

                            <View style={styles.inputGroup}>
                                <Text style={styles.inputLabel}>{t('consumerIdOrMobile')}</Text>
                                <View style={styles.inputWrapper}>
                                    <Ionicons
                                        name="shield-outline"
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
                                </View>
                            </View>

                            <TouchableOpacity
                                style={styles.primaryBtn}
                                onPress={handleSendOtp}
                                disabled={authLoading}
                                activeOpacity={0.8}
                            >
                                {authLoading ? (
                                    <ActivityIndicator color="#FFFFFF" size="small" />
                                ) : (
                                    <>
                                        <Text style={styles.primaryBtnText}>{t('sendOtp')}</Text>
                                        <Ionicons name="paper-plane-outline" size={17} color="#FFFFFF" />
                                    </>
                                )}
                            </TouchableOpacity>
                        </View>
                    )}

                    {/* STEP 2: Verify 6-digit OTP */}
                    {step === 2 && (
                        <View style={styles.card}>
                            <View style={styles.iconCircle}>
                                <Ionicons name="chatbubble-ellipses-outline" size={30} color={colors.primary} />
                            </View>
                            <Text style={styles.cardTitle}>Enter 6-Digit OTP</Text>
                            <Text style={styles.cardSubtitle}>
                                Code sent to <Text style={{ fontWeight: '700', color: '#1E293B' }}>{maskedDestination}</Text>
                            </Text>

                            <View style={styles.inputGroup}>
                                <Text style={styles.inputLabel}>{t('otpPlaceholder')}</Text>
                                <View style={styles.inputWrapper}>
                                    <Ionicons
                                        name="lock-closed-outline"
                                        size={18}
                                        color={colors.textSecondary}
                                        style={styles.inputIcon}
                                    />
                                    <TextInput
                                        style={[styles.textInput, { letterSpacing: 8, fontSize: 18, fontWeight: '700' }]}
                                        placeholder="······"
                                        placeholderTextColor="#9CA3AF"
                                        keyboardType="number-pad"
                                        maxLength={6}
                                        value={otp}
                                        onChangeText={setOtp}
                                    />
                                </View>
                            </View>

                            {/* Demo OTP 1-Tap Autofill Chip */}
                            <TouchableOpacity
                                style={styles.demoOtpChip}
                                onPress={() => setOtp('123456')}
                                activeOpacity={0.7}
                            >
                                <Ionicons name="flash" size={14} color="#D97706" />
                                <Text style={styles.demoOtpText}>{t('useDemoOtp')}</Text>
                            </TouchableOpacity>

                            <View style={styles.timerRow}>
                                {timer > 0 ? (
                                    <Text style={styles.timerText}>
                                        Resend code in <Text style={{ fontWeight: '700' }}>{timer}s</Text>
                                    </Text>
                                ) : (
                                    <TouchableOpacity onPress={handleSendOtp}>
                                        <Text style={styles.resendText}>{t('resendOtp')}</Text>
                                    </TouchableOpacity>
                                )}
                            </View>

                            <TouchableOpacity
                                style={styles.primaryBtn}
                                onPress={handleVerifyOtp}
                                activeOpacity={0.8}
                            >
                                <Text style={styles.primaryBtnText}>{t('verifyAndProceed')}</Text>
                                <Ionicons name="arrow-forward" size={17} color="#FFFFFF" />
                            </TouchableOpacity>
                        </View>
                    )}

                    {/* STEP 3: Set New Password */}
                    {step === 3 && (
                        <View style={styles.card}>
                            <View style={styles.iconCircle}>
                                <Ionicons name="shield-checkmark-outline" size={30} color={colors.primary} />
                            </View>
                            <Text style={styles.cardTitle}>Set New Password</Text>
                            <Text style={styles.cardSubtitle}>
                                Choose a strong password for your electricity account
                            </Text>

                            {/* New Password */}
                            <View style={styles.inputGroup}>
                                <Text style={styles.inputLabel}>New Password</Text>
                                <View style={styles.inputWrapper}>
                                    <Ionicons
                                        name="lock-closed-outline"
                                        size={18}
                                        color={colors.textSecondary}
                                        style={styles.inputIcon}
                                    />
                                    <TextInput
                                        style={styles.textInput}
                                        placeholder={t('newPasswordPlaceholder')}
                                        placeholderTextColor="#9CA3AF"
                                        secureTextEntry={!showPassword}
                                        value={newPassword}
                                        onChangeText={setNewPassword}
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

                            {/* Confirm Password */}
                            <View style={styles.inputGroup}>
                                <Text style={styles.inputLabel}>{t('confirmPassword')}</Text>
                                <View style={styles.inputWrapper}>
                                    <Ionicons
                                        name="checkmark-circle-outline"
                                        size={18}
                                        color={colors.textSecondary}
                                        style={styles.inputIcon}
                                    />
                                    <TextInput
                                        style={styles.textInput}
                                        placeholder={t('confirmNewPasswordPlaceholder')}
                                        placeholderTextColor="#9CA3AF"
                                        secureTextEntry={!showPassword}
                                        value={confirmNewPassword}
                                        onChangeText={setConfirmNewPassword}
                                    />
                                </View>
                            </View>

                            {/* Password Rules */}
                            <View style={styles.ruleBox}>
                                <Text style={styles.ruleTitle}>Password Security Checklist:</Text>
                                <Text style={styles.ruleItem}>
                                    {newPassword.length >= 6 ? '✓' : '•'} At least 6 characters
                                </Text>
                                <Text style={styles.ruleItem}>
                                    {newPassword && newPassword === confirmNewPassword ? '✓' : '•'} Passwords match
                                </Text>
                            </View>

                            <TouchableOpacity
                                style={styles.primaryBtn}
                                onPress={handleResetPassword}
                                disabled={authLoading}
                                activeOpacity={0.8}
                            >
                                {authLoading ? (
                                    <ActivityIndicator color="#FFFFFF" size="small" />
                                ) : (
                                    <>
                                        <Text style={styles.primaryBtnText}>{t('updatePasswordBtn')}</Text>
                                        <Ionicons name="checkmark-done" size={18} color="#FFFFFF" />
                                    </>
                                )}
                            </TouchableOpacity>
                        </View>
                    )}

                    {/* STEP 4: Success View */}
                    {step === 4 && (
                        <View style={styles.card}>
                            <View style={[styles.iconCircle, { backgroundColor: '#DCFCE7' }]}>
                                <Ionicons name="checkmark-circle" size={44} color="#16A34A" />
                            </View>
                            <Text style={styles.successTitle}>Password Updated!</Text>
                            <Text style={styles.successDesc}>{t('passwordResetSuccess')}</Text>

                            <TouchableOpacity
                                style={[styles.primaryBtn, { backgroundColor: '#16A34A', marginTop: 24 }]}
                                onPress={() => navigation.navigate('Login')}
                                activeOpacity={0.8}
                            >
                                <Text style={styles.primaryBtnText}>{t('loginNow')}</Text>
                                <Ionicons name="arrow-forward" size={17} color="#FFFFFF" />
                            </TouchableOpacity>
                        </View>
                    )}

                    {/* Back to Login link */}
                    {step < 4 && (
                        <TouchableOpacity
                            style={styles.cancelLink}
                            onPress={() => navigation.navigate('Login')}
                        >
                            <Text style={styles.cancelText}>← Back to Login</Text>
                        </TouchableOpacity>
                    )}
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
    headerBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
        backgroundColor: '#FFFFFF',
    },
    backBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerBarTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0F172A',
    },
    scrollContainer: {
        paddingHorizontal: 20,
        paddingBottom: 35,
        paddingTop: 16,
    },
    stepIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    stepCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#E2E8F0',
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepCircleActive: {
        backgroundColor: colors.primary,
    },
    stepNumber: {
        fontSize: 13,
        fontWeight: '700',
        color: '#64748B',
    },
    stepNumberActive: {
        color: '#FFFFFF',
    },
    stepLine: {
        width: 48,
        height: 3,
        backgroundColor: '#E2E8F0',
        marginHorizontal: 8,
    },
    stepLineActive: {
        backgroundColor: colors.primary,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 22,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        alignItems: 'center',
    },
    iconCircle: {
        width: 58,
        height: 58,
        borderRadius: 29,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 14,
    },
    cardTitle: {
        fontSize: 19,
        fontWeight: '800',
        color: '#0F172A',
        textAlign: 'center',
    },
    cardSubtitle: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 4,
        marginBottom: 18,
        textAlign: 'center',
        paddingHorizontal: 10,
    },
    inputGroup: {
        width: '100%',
        marginBottom: 14,
    },
    inputLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#334155',
        marginBottom: 6,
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
    demoOtpChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FEF3C7',
        borderWidth: 1,
        borderColor: '#FDE68A',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 6,
        marginBottom: 12,
    },
    demoOtpText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#92400E',
    },
    timerRow: {
        marginBottom: 18,
    },
    timerText: {
        fontSize: 12,
        color: colors.textSecondary,
    },
    resendText: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.primary,
    },
    ruleBox: {
        width: '100%',
        backgroundColor: '#F8FAFC',
        padding: 12,
        borderRadius: 8,
        marginBottom: 18,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    ruleTitle: {
        fontSize: 11,
        fontWeight: '700',
        color: '#334155',
        marginBottom: 4,
    },
    ruleItem: {
        fontSize: 11,
        color: '#64748B',
        marginTop: 2,
    },
    primaryBtn: {
        width: '100%',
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
    primaryBtnText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    successTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: '#16A34A',
        textAlign: 'center',
    },
    successDesc: {
        fontSize: 13,
        color: '#334155',
        textAlign: 'center',
        marginTop: 6,
        lineHeight: 18,
    },
    cancelLink: {
        alignItems: 'center',
        marginTop: 18,
    },
    cancelText: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.primary,
    },
});

