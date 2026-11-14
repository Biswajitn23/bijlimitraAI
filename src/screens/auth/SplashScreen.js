import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
    StatusBar,
    Image,
    Pressable,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SplashScreen({ navigation }) {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.92)).current;
    const glowAnim = useRef(new Animated.Value(0.4)).current;

    useEffect(() => {
        // Entrance animation
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 650,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 7,
                tension: 40,
                useNativeDriver: true,
            }),
            Animated.loop(
                Animated.sequence([
                    Animated.timing(glowAnim, {
                        toValue: 0.8,
                        duration: 1200,
                        useNativeDriver: true,
                    }),
                    Animated.timing(glowAnim, {
                        toValue: 0.35,
                        duration: 1200,
                        useNativeDriver: true,
                    }),
                ])
            ),
        ]).start();

        // Smooth transition to Onboarding
        const timer = setTimeout(() => {
            handleContinue();
        }, 1500);

        return () => clearTimeout(timer);
    }, []);

    const handleContinue = () => {
        navigation.replace('Onboarding');
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#070B14" />

            <Pressable style={styles.pressArea} onPress={handleContinue}>
                {/* Center Brand Identity */}
                <Animated.View
                    style={[
                        styles.brandWrapper,
                        {
                            opacity: fadeAnim,
                            transform: [{ scale: scaleAnim }],
                        },
                    ]}
                >
                    {/* Ambient Glow */}
                    <Animated.View
                        style={[
                            styles.ambientGlow,
                            { opacity: glowAnim },
                        ]}
                    />

                    {/* Logo Icon */}
                    <View style={styles.logoCard}>
                        <Image
                            source={require('../../../assets/icon.png')}
                            style={styles.logoImage}
                            resizeMode="cover"
                        />
                    </View>

                    {/* App Title */}
                    <View style={styles.titleRow}>
                        <Text style={styles.brandTitle}>BijliMitra</Text>
                        <View style={styles.aiBadge}>
                            <Text style={styles.aiBadgeText}>AI</Text>
                        </View>
                    </View>

                    {/* Subtitle */}
                    <Text style={styles.subtitle}>
                        Smart Energy Self-Care • Odisha
                    </Text>
                </Animated.View>

                {/* Bottom Utility Partnership Footer */}
                <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
                    <ActivityIndicator size="small" color="#38BDF8" style={styles.spinner} />
                    <Text style={styles.discomText}>
                        TPCODL • TPNODL • TPWODL • TPSODL
                    </Text>
                    <Text style={styles.discomSubtext}>
                        POWERING HOMES & ENTERPRISES
                    </Text>
                </Animated.View>
            </Pressable>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#070B14',
    },
    pressArea: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 32,
        paddingHorizontal: 24,
    },
    brandWrapper: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        width: '100%',
    },
    ambientGlow: {
        position: 'absolute',
        width: 160,
        height: 160,
        borderRadius: 80,
        backgroundColor: 'rgba(56, 189, 248, 0.2)',
        top: '32%',
    },
    logoCard: {
        width: 92,
        height: 92,
        borderRadius: 22,
        overflow: 'hidden',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.15)',
        shadowColor: '#38BDF8',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.35,
        shadowRadius: 20,
        elevation: 12,
        marginBottom: 20,
    },
    logoImage: {
        width: '100%',
        height: '100%',
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    brandTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FFFFFF',
        letterSpacing: -0.6,
    },
    aiBadge: {
        backgroundColor: 'rgba(56, 189, 248, 0.16)',
        borderWidth: 1,
        borderColor: 'rgba(56, 189, 248, 0.45)',
        paddingHorizontal: 7,
        paddingVertical: 2,
        borderRadius: 8,
    },
    aiBadgeText: {
        fontSize: 12,
        fontWeight: '900',
        color: '#38BDF8',
        letterSpacing: 0.5,
    },
    subtitle: {
        fontSize: 13,
        fontWeight: '500',
        color: '#94A3B8',
        marginTop: 8,
        letterSpacing: 0.2,
    },
    footer: {
        alignItems: 'center',
        paddingBottom: 16,
    },
    spinner: {
        marginBottom: 16,
        transform: [{ scale: 0.85 }],
    },
    discomText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#64748B',
        letterSpacing: 1.6,
    },
    discomSubtext: {
        fontSize: 9,
        fontWeight: '600',
        color: '#475569',
        letterSpacing: 1.2,
        marginTop: 4,
    },
});
