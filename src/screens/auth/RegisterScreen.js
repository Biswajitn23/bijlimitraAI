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

const DISCOMS = [
    { id: 'TPCODL', name: 'TPCODL (Central)', area: 'Bhubaneswar, Cuttack, Puri' },
    { id: 'TPWODL', name: 'TPWODL (Western)', area: 'Sambalpur, Rourkela' },
    { id: 'TPSODL', name: 'TPSODL (Southern)', area: 'Berhampur, Jeypore' },
    { id: 'TPNODL', name: 'TPNODL (Northern)', area: 'Balasore, Baripada' },
];

export default function RegisterScreen({ navigation }) {
    const { register, authLoading } = useAuth();
    const { language, t } = useLanguage();

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [consumerNumber, setConsumerNumber] = useState('');
    const [selectedDiscom, setSelectedDiscom] = useState('TPCODL');
    const [address, setAddress] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [agreeTerms, setAgreeTerms] = useState(true);

    const handleRegister = async () => {
        if (!name.trim() || !phone.trim() || !consumerNumber.trim() || !password.trim()) {
            Alert.alert(t('register'), t('allFieldsRequired'));
            return;
        }

        if (phone.trim().length < 10) {
            Alert.alert(t('register'), 'Please enter a valid 10-digit mobile number.');
            return;
        }

        if (consumerNumber.trim().length < 8) {
            Alert.alert(t('register'), 'Consumer Number must be at least 8 digits (standard TPCODL 11-12 digits).');
            return;
        }

        if (password.length < 6) {
            Alert.alert(t('register'), t('passwordTooShort'));
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert(t('register'), t('passwordsDoNotMatch'));
            return;
        }

        if (!agreeTerms) {
            Alert.alert(t('register'), 'Please agree to the Terms of Service to continue.');
            return;
        }

        const res = await register({
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim() || `${phone.trim()}@bijlimitra.in`,
            consumerNumber: consumerNumber.trim(),
            password: password.trim(),
            address: address.trim() || 'Odisha Consumer Address',
            discom: DISCOMS.find((d) => d.id === selectedDiscom)?.name || 'TP Central Odisha Distribution Ltd (TPCODL)',
        });

        if (!res.success) {
            Alert.alert(t('register'), res.error || 'Failed to create account.');
        } else {
            Alert.alert(
                t('registrationSuccess'),
                `Welcome ${name}! Your consumer meter ${consumerNumber} has been linked to BijliMitra AI.`
            );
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
                        onPress={() => navigation.goBack()}
                        activeOpacity={0.7}
                    >
                        <Ionicons name="arrow-back" size={20} color="#1E293B" />
                    </TouchableOpacity>
                    <Text style={styles.headerBarTitle}>{t('signUp')}</Text>
                    <View style={{ width: 36 }} />
                </View>

                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.introBox}>
                        <Text style={styles.title}>{t('signUp')}</Text>
                        <Text style={styles.subtitle}>{t('registerSubtitle')}</Text>
                    </View>

                    {/* Registration Card */}
                    <View style={styles.card}>
                        {/* Full Name */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>
                                {t('fullName')} <Text style={styles.required}>*</Text>
                            </Text>
                            <View style={styles.inputWrapper}>
                                <Ionicons
                                    name="person-outline"
                                    size={18}
                                    color={colors.textSecondary}
                                    style={styles.inputIcon}
                                />
                                <TextInput
                                    style={styles.textInput}
                                    placeholder={t('fullNamePlaceholder')}
                                    placeholderTextColor="#9CA3AF"
                                    value={name}
                                    onChangeText={setName}
                                />
                            </View>
                        </View>

                        {/* Mobile Number */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>
                                {t('phoneNumber')} <Text style={styles.required}>*</Text>
                            </Text>
                            <View style={styles.inputWrapper}>
                                <Text style={styles.countryCode}>+91</Text>
                                <TextInput
                                    style={styles.textInput}
                                    placeholder={t('mobilePlaceholder')}
                                    placeholderTextColor="#9CA3AF"
                                    keyboardType="phone-pad"
                                    maxLength={10}
                                    value={phone}
                                    onChangeText={setPhone}
                                />
                            </View>
                        </View>

                        {/* Email */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>{t('emailAddress')}</Text>
                            <View style={styles.inputWrapper}>
                                <Ionicons
                                    name="mail-outline"
                                    size={18}
                                    color={colors.textSecondary}
                                    style={styles.inputIcon}
                                />
                                <TextInput
                                    style={styles.textInput}
                                    placeholder={t('emailPlaceholder')}
                                    placeholderTextColor="#9CA3AF"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    value={email}
                                    onChangeText={setEmail}
                                />
                            </View>
                        </View>

                        {/* Odisha Consumer Number */}
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Text style={styles.inputLabel}>
                                    {t('consumerNumber')} <Text style={styles.required}>*</Text>
                                </Text>
                                <Text style={styles.hintBadge}>11-12 Digits</Text>
                            </View>
                            <View style={styles.inputWrapper}>
                                <Ionicons
                                    name="flash-outline"
                                    size={18}
                                    color="#D97706"
                                    style={styles.inputIcon}
                                />
                                <TextInput
                                    style={styles.textInput}
                                    placeholder={t('consumerNoPlaceholder')}
                                    placeholderTextColor="#9CA3AF"
                                    keyboardType="number-pad"
                                    value={consumerNumber}
                                    onChangeText={setConsumerNumber}
                                />
                            </View>
                        </View>

                        {/* DISCOM Selector */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>{t('selectDiscom')}</Text>
                            <View style={styles.discomGrid}>
                                {DISCOMS.map((d) => (
                                    <TouchableOpacity
                                        key={d.id}
                                        style={[
                                            styles.discomChip,
                                            selectedDiscom === d.id && styles.discomChipActive,
                                        ]}
                                        onPress={() => setSelectedDiscom(d.id)}
                                        activeOpacity={0.7}
                                    >
                                        <Text
                                            style={[
                                                styles.discomText,
                                                selectedDiscom === d.id && styles.discomTextActive,
                                            ]}
                                        >
                                            {d.id}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Billing Address / City */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>Service / Billing Address</Text>
                            <View style={styles.inputWrapper}>
                                <Ionicons
                                    name="location-outline"
                                    size={18}
                                    color={colors.textSecondary}
                                    style={styles.inputIcon}
                                />
                                <TextInput
                                    style={styles.textInput}
                                    placeholder={t('serviceAddressPlaceholder')}
                                    placeholderTextColor="#9CA3AF"
                                    value={address}
                                    onChangeText={setAddress}
                                />
                            </View>
                        </View>

                        {/* Password */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>
                                {t('password')} <Text style={styles.required}>*</Text>
                            </Text>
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

                        {/* Confirm Password */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>
                                {t('confirmPassword')} <Text style={styles.required}>*</Text>
                            </Text>
                            <View style={styles.inputWrapper}>
                                <Ionicons
                                    name="shield-checkmark-outline"
                                    size={18}
                                    color={colors.textSecondary}
                                    style={styles.inputIcon}
                                />
                                <TextInput
                                    style={styles.textInput}
                                    placeholder={t('confirmNewPasswordPlaceholder')}
                                    placeholderTextColor="#9CA3AF"
                                    secureTextEntry={!showConfirmPassword}
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                />
                                <TouchableOpacity
                                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                                    style={styles.eyeBtn}
                                >
                                    <Ionicons
                                        name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                                        size={18}
                                        color={colors.textSecondary}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Terms of Service Checkbox */}
                        <TouchableOpacity
                            style={styles.agreeRow}
                            onPress={() => setAgreeTerms(!agreeTerms)}
                            activeOpacity={0.7}
                        >
                            <View
                                style={[
                                    styles.checkbox,
                                    agreeTerms && styles.checkboxActive,
                                ]}
                            >
                                {agreeTerms && (
                                    <Ionicons name="checkmark" size={13} color="#FFFFFF" />
                                )}
                            </View>
                            <Text style={styles.agreeText}>{t('agreeTerms')}</Text>
                        </TouchableOpacity>

                        {/* Submit Button */}
                        <TouchableOpacity
                            style={styles.submitBtn}
                            onPress={handleRegister}
                            disabled={authLoading}
                            activeOpacity={0.8}
                        >
                            {authLoading ? (
                                <ActivityIndicator color="#FFFFFF" size="small" />
                            ) : (
                                <>
                                    <Text style={styles.submitBtnText}>{t('register')}</Text>
                                    <Ionicons name="checkmark-circle" size={19} color="#FFFFFF" />
                                </>
                            )}
                        </TouchableOpacity>
                    </View>

                    {/* Back to Login */}
                    <View style={styles.loginPrompt}>
                        <Text style={styles.promptText}>{t('alreadyHaveAccount')}</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.loginLink}> {t('loginNow')}</Text>
                        </TouchableOpacity>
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
    introBox: {
        marginBottom: 16,
    },
    title: {
        fontSize: 22,
        fontWeight: '800',
        color: '#0F172A',
    },
    subtitle: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 4,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 18,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    inputGroup: {
        marginBottom: 14,
    },
    labelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    inputLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#334155',
        marginBottom: 6,
    },
    required: {
        color: '#EF4444',
    },
    hintBadge: {
        fontSize: 10,
        fontWeight: '600',
        color: '#D97706',
        backgroundColor: '#FEF3C7',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 6,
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
    countryCode: {
        fontSize: 14,
        fontWeight: '700',
        color: '#334155',
        marginRight: 8,
        paddingRight: 8,
        borderRightWidth: 1,
        borderRightColor: '#CBD5E1',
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
    discomGrid: {
        flexDirection: 'row',
        gap: 8,
        flexWrap: 'wrap',
    },
    discomChip: {
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        backgroundColor: '#F8FAFC',
    },
    discomChipActive: {
        backgroundColor: '#EFF6FF',
        borderColor: colors.primary,
    },
    discomText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#475569',
    },
    discomTextActive: {
        color: colors.primary,
        fontWeight: '700',
    },
    agreeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        marginBottom: 16,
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
    agreeText: {
        fontSize: 11,
        color: '#475569',
        flex: 1,
        lineHeight: 16,
    },
    submitBtn: {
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
    submitBtnText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    loginPrompt: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 18,
    },
    promptText: {
        fontSize: 13,
        color: colors.textSecondary,
    },
    loginLink: {
        fontSize: 13,
        fontWeight: '700',
        color: colors.primary,
    },
});

