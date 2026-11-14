import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

/**
 * 1. Animated Concentric Energy Pulse
 * Creates an expanding, fading electromagnetic wave around energy elements.
 */
export function AnimatedEnergyPulse({
    size = 48,
    color = '#F59E0B',
    children,
    pulseSpeed = 1600,
}) {
    const pulseAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const loop = Animated.loop(
            Animated.timing(pulseAnim, {
                toValue: 1,
                duration: pulseSpeed,
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
            })
        );
        loop.start();
        return () => loop.stop();
    }, [pulseAnim, pulseSpeed]);

    const scale = pulseAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 1.6],
    });

    const opacity = pulseAnim.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0.65, 0.25, 0],
    });

    return (
        <View style={[styles.pulseContainer, { width: size, height: size }]}>
            <Animated.View
                style={[
                    styles.pulseWave,
                    {
                        width: size,
                        height: size,
                        borderRadius: size / 2,
                        borderColor: color,
                        backgroundColor: color,
                        transform: [{ scale }],
                        opacity,
                    },
                ]}
            />
            <View style={{ zIndex: 2 }}>{children}</View>
        </View>
    );
}

/**
 * 2. Animated Digital / Analog Electricity Meter Graphic
 * Features spinning meter disc, flashing kWh pulse LED, and live grid metrics.
 */
export function AnimatedElectricMeter({
    consumerNumber = '10084729104',
    reading = 14788,
    units = 240,
    status = 'ACTIVE',
}) {
    const { colors, isDark } = useTheme();

    // Disc rotation animation
    const rotateAnim = useRef(new Animated.Value(0)).current;
    // Blink LED animation
    const blinkAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // Continuous disc rotation
        const rotateLoop = Animated.loop(
            Animated.timing(rotateAnim, {
                toValue: 1,
                duration: 3000,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        );

        // Blinking impulse LED
        const blinkLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(blinkAnim, {
                    toValue: 0.2,
                    duration: 400,
                    useNativeDriver: true,
                }),
                Animated.timing(blinkAnim, {
                    toValue: 1,
                    duration: 400,
                    useNativeDriver: true,
                }),
            ])
        );

        rotateLoop.start();
        blinkLoop.start();

        return () => {
            rotateLoop.stop();
            blinkLoop.stop();
        };
    }, [rotateAnim, blinkAnim]);

    const spin = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <View
            style={[
                styles.meterCard,
                {
                    backgroundColor: isDark ? '#111827' : '#0F172A',
                    borderColor: isDark ? 'rgba(56, 189, 248, 0.3)' : '#334155',
                },
            ]}
        >
            {/* Top row */}
            <View style={styles.meterHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Ionicons name="flash" size={15} color="#F59E0B" />
                    <Text style={styles.meterBrand}>TPCODL SMART METER · ODISHA</Text>
                </View>
                <View style={styles.meterLedRow}>
                    <Animated.View
                        style={[
                            styles.meterLed,
                            { backgroundColor: '#EF4444', opacity: blinkAnim },
                        ]}
                    />
                    <Text style={styles.meterLedText}>imp/kWh</Text>
                </View>
            </View>

            {/* Reading Odometer */}
            <View style={styles.odometerBox}>
                <View style={styles.odometerDigits}>
                    {String(reading)
                        .padStart(6, '0')
                        .split('')
                        .map((char, idx) => (
                            <View
                                key={idx}
                                style={[
                                    styles.digitSlot,
                                    idx >= 5 && { backgroundColor: '#EF4444' },
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.digitText,
                                        idx >= 5 && { color: '#FFFFFF' },
                                    ]}
                                >
                                    {char}
                                </Text>
                            </View>
                        ))}
                    <Text style={styles.kwhUnit}>kWh</Text>
                </View>
            </View>

            {/* Rotating Disc Simulation */}
            <View style={styles.discSection}>
                <View style={styles.discTrack}>
                    <Animated.View
                        style={[
                            styles.discMarker,
                            {
                                transform: [{ rotate: spin }],
                            },
                        ]}
                    >
                        <View style={styles.discStripe} />
                    </Animated.View>
                </View>
                <Text style={styles.discSpeedText}>Current Load: 1.48 kW · 50 Hz</Text>
            </View>

            {/* Meter Meta Footer */}
            <View style={styles.meterFooter}>
                <Text style={styles.meterNoText}>Meter: TPC-OD-94821</Text>
                <View style={styles.statusPill}>
                    <Text style={styles.statusPillText}>● {status}</Text>
                </View>
            </View>
        </View>
    );
}

/**
 * 3. Floating Electric Spark / Lightning Bolt
 * Floating neon spark graphic with soft translation & glow.
 */
export function FloatingElectricSpark({ size = 24, color = '#FACC15' }) {
    const floatAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const loop = Animated.loop(
            Animated.sequence([
                Animated.timing(floatAnim, {
                    toValue: -6,
                    duration: 1200,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(floatAnim, {
                    toValue: 0,
                    duration: 1200,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
            ])
        );
        loop.start();
        return () => loop.stop();
    }, [floatAnim]);

    return (
        <Animated.View
            style={{
                transform: [{ translateY: floatAnim }],
            }}
        >
            <Ionicons name="flash" size={size} color={color} />
        </Animated.View>
    );
}

/**
 * 4. Live Alternating Current Waveform Graphic
 * Visualizes 50Hz grid stability.
 */
export function LiveGridWave({ frequency = '50.04 Hz', voltage = '232.4 V' }) {
    const { colors, isDark } = useTheme();
    const waveAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const loop = Animated.loop(
            Animated.timing(waveAnim, {
                toValue: 1,
                duration: 2000,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        );
        loop.start();
        return () => loop.stop();
    }, [waveAnim]);

    const translateX = waveAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -32],
    });

    return (
        <View
            style={[
                styles.gridWaveCard,
                {
                    backgroundColor: isDark ? 'rgba(56, 189, 248, 0.08)' : '#F0FDF4',
                    borderColor: isDark ? 'rgba(56, 189, 248, 0.25)' : '#BBF7D0',
                },
            ]}
        >
            <View style={styles.gridWaveHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Ionicons name="pulse" size={16} color={isDark ? '#38BDF8' : '#16A34A'} />
                    <Text
                        style={[
                            styles.gridWaveTitle,
                            { color: isDark ? '#38BDF8' : '#166534' },
                        ]}
                    >
                        Live Odisha Grid Telemetry (TPCODL)
                    </Text>
                </View>
                <Text style={styles.liveTag}>LIVE</Text>
            </View>

            <View style={styles.telemetryRow}>
                <View style={styles.telemetryItem}>
                    <Text style={styles.telemetryLabel}>AC VOLTAGE</Text>
                    <Text style={[styles.telemetryVal, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                        {voltage}
                    </Text>
                </View>
                <View style={styles.telemetryDivider} />
                <View style={styles.telemetryItem}>
                    <Text style={styles.telemetryLabel}>FREQUENCY</Text>
                    <Text style={[styles.telemetryVal, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                        {frequency}
                    </Text>
                </View>
                <View style={styles.telemetryDivider} />
                <View style={styles.telemetryItem}>
                    <Text style={styles.telemetryLabel}>GRID STATUS</Text>
                    <Text style={[styles.telemetryVal, { color: '#16A34A' }]}>STABLE</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    pulseContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    pulseWave: {
        position: 'absolute',
        borderWidth: 1.5,
    },
    meterCard: {
        borderRadius: 16,
        padding: 16,
        borderWidth: 1.5,
        marginVertical: 10,
    },
    meterHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    meterBrand: {
        fontSize: 11,
        fontWeight: '800',
        color: '#94A3B8',
        letterSpacing: 0.5,
    },
    meterLedRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    meterLed: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    meterLedText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#94A3B8',
    },
    odometerBox: {
        backgroundColor: '#000000',
        borderRadius: 10,
        padding: 10,
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: '#334155',
    },
    odometerDigits: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    digitSlot: {
        width: 28,
        height: 38,
        backgroundColor: '#1E293B',
        borderRadius: 4,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#475569',
    },
    digitText: {
        fontSize: 20,
        fontWeight: '900',
        color: '#FFFFFF',
        fontFamily: 'monospace',
    },
    kwhUnit: {
        fontSize: 13,
        fontWeight: '800',
        color: '#EF4444',
        marginLeft: 8,
    },
    discSection: {
        alignItems: 'center',
        marginVertical: 12,
    },
    discTrack: {
        width: '85%',
        height: 8,
        backgroundColor: '#1E293B',
        borderRadius: 4,
        overflow: 'hidden',
        justifyContent: 'center',
    },
    discMarker: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    discStripe: {
        width: 14,
        height: '100%',
        backgroundColor: '#EF4444',
    },
    discSpeedText: {
        fontSize: 10,
        color: '#94A3B8',
        marginTop: 6,
    },
    meterFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderTopColor: '#334155',
        paddingTop: 10,
    },
    meterNoText: {
        fontSize: 11,
        color: '#94A3B8',
        fontWeight: '600',
    },
    statusPill: {
        backgroundColor: '#064E3B',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 12,
    },
    statusPillText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#34D399',
    },
    gridWaveCard: {
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        marginBottom: 12,
    },
    gridWaveHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    gridWaveTitle: {
        fontSize: 12,
        fontWeight: '800',
    },
    liveTag: {
        fontSize: 9,
        fontWeight: '900',
        color: '#16A34A',
        backgroundColor: '#DCFCE7',
        paddingHorizontal: 5,
        paddingVertical: 1,
        borderRadius: 4,
    },
    telemetryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    telemetryItem: {
        alignItems: 'center',
        flex: 1,
    },
    telemetryLabel: {
        fontSize: 9,
        fontWeight: '700',
        color: '#64748B',
    },
    telemetryVal: {
        fontSize: 13,
        fontWeight: '900',
        marginTop: 2,
    },
    telemetryDivider: {
        width: 1,
        height: 20,
        backgroundColor: '#CBD5E1',
    },
});

