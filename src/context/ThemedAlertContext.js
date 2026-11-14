import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    Modal,
    TouchableOpacity,
    StyleSheet,
    Animated,
    Alert as NativeAlert,
    Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './ThemeContext';

const ThemedAlertContext = createContext(null);

const originalNativeAlert = NativeAlert.alert;

export function ThemedAlertProvider({ children }) {
    const { colors, isDark, themeMode } = useTheme();

    const [alertConfig, setAlertConfig] = useState(null);
    const scaleAnim = useRef(new Animated.Value(0.85)).current;
    const opacityAnim = useRef(new Animated.Value(0)).current;

    const showAlert = (title, message, buttons = [{ text: 'OK' }]) => {
        setAlertConfig({
            title: title || 'BijliMitra Alert',
            message: message || '',
            buttons: buttons && buttons.length > 0 ? buttons : [{ text: 'OK' }],
        });
    };

    const hideAlert = () => {
        Animated.timing(opacityAnim, {
            toValue: 0,
            duration: 150,
            useNativeDriver: true,
        }).start(() => {
            setAlertConfig(null);
        });
    };

    // Override global Native Alert so all Alert.alert(...) calls throughout the app use this themed popup!
    useEffect(() => {
        NativeAlert.alert = (title, message, buttons) => {
            showAlert(title, message, buttons);
        };

        return () => {
            NativeAlert.alert = originalNativeAlert;
        };
    }, [colors, isDark, themeMode]);

    useEffect(() => {
        if (alertConfig) {
            scaleAnim.setValue(0.85);
            opacityAnim.setValue(0);

            Animated.parallel([
                Animated.spring(scaleAnim, {
                    toValue: 1,
                    friction: 6,
                    tension: 65,
                    useNativeDriver: true,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 1,
                    duration: 180,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [alertConfig, scaleAnim, opacityAnim]);

    // Determine icon based on title / message content
    const getAlertIcon = () => {
        if (!alertConfig) return { name: 'flash', color: colors.primary, bg: colors.primarySoft };

        const str = `${alertConfig.title} ${alertConfig.message}`.toLowerCase();

        if (str.includes('error') || str.includes('invalid') || str.includes('delete') || str.includes('remove') || str.includes('fail')) {
            return {
                name: 'alert-circle',
                color: '#EF4444',
                bg: isDark ? 'rgba(239, 68, 68, 0.2)' : '#FEE2E2',
            };
        }

        if (str.includes('success') || str.includes('verified') || str.includes('saved') || str.includes('confirmed') || str.includes('updated')) {
            return {
                name: 'checkmark-circle',
                color: '#10B981',
                bg: isDark ? 'rgba(16, 185, 129, 0.2)' : '#DCFCE7',
            };
        }

        if (str.includes('due') || str.includes('rebate') || str.includes('warning') || str.includes('caution')) {
            return {
                name: 'alarm-outline',
                color: '#F59E0B',
                bg: isDark ? 'rgba(245, 158, 11, 0.2)' : '#FEF3C7',
            };
        }

        return {
            name: 'flash',
            color: colors.primary,
            bg: isDark ? colors.primarySoft : '#EFF6FF',
        };
    };

    const iconData = getAlertIcon();

    const handleButtonPress = (btn) => {
        hideAlert();
        if (btn.onPress) {
            setTimeout(() => {
                btn.onPress();
            }, 100);
        }
    };

    return (
        <ThemedAlertContext.Provider value={{ showAlert, hideAlert }}>
            {children}

            {alertConfig && (
                <Modal
                    visible={!!alertConfig}
                    transparent={true}
                    animationType="none"
                    onRequestClose={hideAlert}
                >
                    <View
                        style={[
                            styles.backdrop,
                            {
                                backgroundColor: isDark
                                    ? 'rgba(5, 7, 14, 0.78)'
                                    : 'rgba(15, 23, 42, 0.58)',
                            },
                        ]}
                    >
                        <Animated.View
                            style={[
                                styles.dialogCard,
                                {
                                    backgroundColor: colors.surface,
                                    borderColor: colors.border,
                                    shadowColor: isDark ? colors.electricCyan : '#000000',
                                    transform: [{ scale: scaleAnim }],
                                    opacity: opacityAnim,
                                },
                                isDark && styles.darkCardGlow,
                                themeMode === 'electric' && styles.electricCardGlow,
                            ]}
                        >
                            {/* Decorative Energy Stripe */}
                            <View
                                style={[
                                    styles.energyStripe,
                                    { backgroundColor: iconData.color },
                                ]}
                            />

                            {/* Header Icon */}
                            <View style={[styles.iconCircle, { backgroundColor: iconData.bg }]}>
                                <Ionicons name={iconData.name} size={32} color={iconData.color} />
                            </View>

                            {/* Title */}
                            <Text
                                style={[
                                    styles.dialogTitle,
                                    { color: colors.text },
                                    themeMode === 'electric' && { color: '#FEF08A' },
                                ]}
                            >
                                {alertConfig.title}
                            </Text>

                            {/* Message */}
                            {alertConfig.message ? (
                                <Text
                                    style={[
                                        styles.dialogMessage,
                                        { color: colors.textSecondary },
                                    ]}
                                >
                                    {alertConfig.message}
                                </Text>
                            ) : null}

                            {/* Action Buttons */}
                            <View
                                style={[
                                    styles.buttonRow,
                                    alertConfig.buttons.length > 2 && styles.buttonCol,
                                ]}
                            >
                                {alertConfig.buttons.map((btn, index) => {
                                    const isCancel = btn.style === 'cancel';
                                    const isDestructive = btn.style === 'destructive';
                                    const isPrimary = !isCancel && !isDestructive;

                                    return (
                                        <TouchableOpacity
                                            key={index}
                                            style={[
                                                styles.dialogBtn,
                                                isCancel && [
                                                    styles.cancelBtn,
                                                    { backgroundColor: isDark ? '#1F2937' : '#F1F5F9' },
                                                ],
                                                isDestructive && styles.destructiveBtn,
                                                isPrimary && [
                                                    styles.primaryBtn,
                                                    { backgroundColor: colors.primary },
                                                ],
                                                alertConfig.buttons.length === 2 && { flex: 1 },
                                                alertConfig.buttons.length > 2 && { width: '100%', marginBottom: 8 },
                                            ]}
                                            onPress={() => handleButtonPress(btn)}
                                            activeOpacity={0.8}
                                        >
                                            <Text
                                                style={[
                                                    styles.dialogBtnText,
                                                    isCancel && { color: isDark ? '#94A3B8' : '#475569' },
                                                    isDestructive && { color: '#FFFFFF', fontWeight: '800' },
                                                    isPrimary && {
                                                        color: themeMode === 'electric' ? '#05070E' : '#FFFFFF',
                                                        fontWeight: '800',
                                                    },
                                                ]}
                                            >
                                                {btn.text}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        </Animated.View>
                    </View>
                </Modal>
            )}
        </ThemedAlertContext.Provider>
    );
}

export function useThemedAlert() {
    const context = useContext(ThemedAlertContext);
    if (!context) {
        return {
            showAlert: (t, m, b) => NativeAlert.alert(t, m, b),
            hideAlert: () => {},
        };
    }
    return context;
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 28,
    },
    dialogCard: {
        width: Math.min(width - 56, 380),
        borderRadius: 22,
        padding: 22,
        alignItems: 'center',
        borderWidth: 1.5,
        position: 'relative',
        overflow: 'hidden',
        elevation: 20,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.35,
        shadowRadius: 20,
    },
    darkCardGlow: {
        borderColor: 'rgba(56, 189, 248, 0.4)',
        shadowColor: '#38BDF8',
        shadowOpacity: 0.25,
    },
    electricCardGlow: {
        borderColor: '#FACC15',
        shadowColor: '#FACC15',
        shadowOpacity: 0.35,
    },
    energyStripe: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 4,
    },
    iconCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 6,
        marginBottom: 14,
    },
    dialogTitle: {
        fontSize: 18,
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: 6,
        paddingHorizontal: 8,
    },
    dialogMessage: {
        fontSize: 13,
        textAlign: 'center',
        lineHeight: 18,
        marginBottom: 20,
        paddingHorizontal: 6,
    },
    buttonRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        width: '100%',
    },
    buttonCol: {
        flexDirection: 'column',
    },
    dialogBtn: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 100,
    },
    dialogBtnText: {
        fontSize: 14,
        fontWeight: '700',
    },
    primaryBtn: {
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 2,
    },
    cancelBtn: {
        borderWidth: 1,
        borderColor: 'rgba(148, 163, 184, 0.2)',
    },
    destructiveBtn: {
        backgroundColor: '#DC2626',
    },
});

