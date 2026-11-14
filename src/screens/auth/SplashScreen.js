import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
    Easing,
    TouchableOpacity,
    StatusBar,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { AnimatedEnergyPulse } from '../../components/EnergyGraphics';

export default function SplashScreen({ navigation }) {
    const { colors, isDark } = useTheme();
    const { session } = useAuth();

    // Progress bar animation
    const progressAnim = useRef(new Animated.Value(0)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.9)).current;

    useEffect(() => {
        // Fade in entrance
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 6,
                tension: 40,
                useNativeDriver: true,
            }),
            Animated.timing(progressAnim, {
                toValue: 1,
                duration: 1800,
                easing: Easing.inOut(Easing.ease),
                useNativeDriver: false,
            }),
        ]).start();

        // Auto-navigate after 2.1 seconds
        const timer = setTimeout(() => {
            handleContinue();
        }, 2100);

        return () => clearTimeout(timer);
    }, []);

    const handleContinue = () => {
        navigation.replace('Onboarding');
    };

    const progressWidth = progressAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0%', '100%'],
    });

    return (
        <SafeAreaView
            style={[
                styles.container,
                { backgroundColor: isDark ? '#0B0F19' : '#0F172A' },
            ]}
        >
            <StatusBar barStyle="light-content" backgroundColor={isDark ? '#0B0F19' : '#0F172A'} />

            <Animated.View
                style={[
                    styles.content,
                    {
                        opacity: fadeAnim,
                        transform: [{ scale: scaleAnim }],
                    },
                ]}
            >
                {/* Partner Badge */}
                <View style={styles.partnerBadge}>
                    <Ionicons name="flash" size={13} color="#F59E0B" />
                    <Text style={styles.partnerBadgeText}>
                        ODISHA DISCOM UTILITY PLATFORM
                    </Text>
                </View>

                {/* Concentric Energy Pulse Logo */}
                <View style={styles.logoWrapper}>
                    <AnimatedEnergyPulse size={104} color="#38BDF8" pulseSpeed={1800}>
                        <Image
                            source={require('../../../assets/icon.png')}
                            style={{ width: 84, height: 84, borderRadius: 20 }}
                            resizeMode="cover"
                        />
                    </AnimatedEnergyPulse>
                </View>

                {/* App Brand Name */}
                <Text style={styles.appName}>BijliMitra AI</Text>
                <Text style={styles.appScriptTitle}>ବିଜୁଳିମିତ୍ର AI · बिजलीमित्र AI</Text>
                <Text style={styles.appSubtitle}>
                    Smart Electricity Self-Care & AI Bill Assistant
                </Text>

                {/* Progress Bar & Grid Connect Simulation */}
                <View style={styles.progressContainer}>
                    <View style={styles.progressBarBg}>
                        <Animated.View
                            style={[
                                styles.progressBarFill,
                                {
                                    width: progressWidth,
                                    backgroundColor: colors.primary,
                                },
                            ]}
                        />
                    </View>
                    <Text style={styles.connectingText}>Connecting to TPCODL Grid Core...</Text>
                </View>

                {/* DISCOMs Supported Tags */}
                <View style={styles.discomsRow}>
                    {['TPCODL', 'TPWODL', 'TPSODL', 'TPNODL'].map((d) => (
                        <View key={d} style={styles.discomPill}>
                            <Text style={styles.discomText}>{d}</Text>
                        </View>
                    ))}
                </View>

                {/* Skip / Continue Button */}
                <TouchableOpacity
                    style={styles.skipBtn}
                    onPress={handleContinue}
                    activeOpacity={0.7}
                >
                    <Text style={styles.skipText}>Tap to Continue →</Text>
                </TouchableOpacity>
            </Animated.View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    content: {
        alignItems: 'center',
        width: '100%',
    },
    partnerBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(245, 158, 11, 0.15)',
        borderWidth: 1,
        borderColor: 'rgba(245, 158, 11, 0.35)',
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 20,
        gap: 6,
        marginBottom: 35,
    },
    partnerBadgeText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#FBBF24',
        letterSpacing: 0.8,
    },
    logoWrapper: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
    },
    logoCircle: {
        width: 76,
        height: 76,
        borderRadius: 38,
        backgroundColor: '#C62828',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#EF4444',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.5,
        shadowRadius: 14,
        elevation: 10,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    appName: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FFFFFF',
        letterSpacing: -0.5,
    },
    appScriptTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#94A3B8',
        marginTop: 4,
    },
    appSubtitle: {
        fontSize: 13,
        color: '#CBD5E1',
        textAlign: 'center',
        marginTop: 8,
        lineHeight: 18,
        paddingHorizontal: 20,
    },
    progressContainer: {
        width: '75%',
        alignItems: 'center',
        marginTop: 45,
    },
    progressBarBg: {
        width: '100%',
        height: 4,
        backgroundColor: '#334155',
        borderRadius: 2,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 2,
    },
    connectingText: {
        fontSize: 11,
        color: '#94A3B8',
        marginTop: 8,
    },
    discomsRow: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 35,
    },
    discomPill: {
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.15)',
        paddingHorizontal: 9,
        paddingVertical: 4,
        borderRadius: 6,
    },
    discomText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#94A3B8',
    },
    skipBtn: {
        marginTop: 30,
        paddingVertical: 8,
        paddingHorizontal: 16,
    },
    skipText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#38BDF8',
    },
});

