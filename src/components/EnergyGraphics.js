import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

/**
 * 1. Subtle Concentric Energy Pulse
 * Premium soft radar ring around key energy icons.
 */
export function AnimatedEnergyPulse({
    size = 48,
    color = '#2563EB',
    children,
    pulseSpeed = 2000,
}) {
    const pulseAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const loop = Animated.loop(
            Animated.timing(pulseAnim, {
                toValue: 1,
                duration: pulseSpeed,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            })
        );
        loop.start();
        return () => loop.stop();
    }, [pulseAnim, pulseSpeed]);

    const scale = pulseAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 1.45],
    });

    const opacity = pulseAnim.interpolate({
        inputRange: [0, 0.4, 1],
        outputRange: [0.45, 0.2, 0],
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
 * 2. Modern Smart Meter Telemetry Card
 * Clean, executive smart meter feed with real-time grid metrics,
 * live AMR connection indicator, and crisp digital typography.
 */
export function AnimatedElectricMeter({
    consumerNumber = '10084729104',
    reading = 14788,
    units = 240,
    status = 'ACTIVE',
}) {
    const { colors, isDark } = useTheme();

    // Pulse dot animation for live telemetry
    const pulseAnim = useRef(new Animated.Value(0.4)).current;

    useEffect(() => {
        const loop = Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 1000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 0.4,
                    duration: 1000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
            ])
        );
        loop.start();
        return () => loop.stop();
    }, [pulseAnim]);

    const formattedReading = Number(reading || 14788).toLocaleString('en-IN', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
    });

    return (
        <View
            style={[
                styles.telemetryCard,
                {
                    backgroundColor: isDark ? '#111827' : '#FFFFFF',
                    borderColor: isDark ? '#1E293B' : '#E2E8F0',
                },
            ]}
        >
            {/* Header */}
            <View style={styles.cardHeader}>
                <View style={styles.headerLeft}>
                    <View style={[styles.iconBadge, { backgroundColor: isDark ? 'rgba(56, 189, 248, 0.12)' : '#EFF6FF' }]}>
                        <Ionicons name="speedometer-outline" size={16} color={isDark ? '#38BDF8' : '#2563EB'} />
                    </View>
                    <View>
                        <Text style={[styles.cardTitle, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                            Smart Meter Telemetry
                        </Text>
                        <Text style={[styles.cardSub, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                            TPCODL Automated Meter Reading
                        </Text>
                    </View>
                </View>

                <View style={[styles.statusBadge, { backgroundColor: isDark ? 'rgba(16, 185, 129, 0.12)' : '#ECFDF5' }]}>
                    <Animated.View
                        style={[
                            styles.liveDot,
                            { opacity: pulseAnim },
                        ]}
                    />
                    <Text style={[styles.statusText, { color: isDark ? '#34D399' : '#059669' }]}>
                        LIVE
                    </Text>
                </View>
            </View>

            {/* Reading Display */}
            <View style={[styles.readingContainer, { backgroundColor: isDark ? '#0B0F19' : '#F8FAFC', borderColor: isDark ? '#1E293B' : '#EEF2F6' }]}>
                <View>
                    <Text style={[styles.metricLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                        CUMULATIVE CONSUMPTION
                    </Text>
                    <View style={styles.readingRow}>
                        <Text style={[styles.readingValue, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                            {formattedReading}
                        </Text>
                        <Text style={[styles.readingUnit, { color: isDark ? '#38BDF8' : '#2563EB' }]}>
                            kWh
                        </Text>
                    </View>
                </View>

                <View style={styles.meterMeta}>
                    <Text style={[styles.meterMetaLabel, { color: isDark ? '#64748B' : '#94A3B8' }]}>
                        METER ID
                    </Text>
                    <Text style={[styles.meterMetaValue, { color: isDark ? '#CBD5E1' : '#334155' }]}>
                        TPC-OD-94821
                    </Text>
                </View>
            </View>

            {/* Live Grid Metrics */}
            <View style={styles.gridMetricsRow}>
                <View style={styles.metricItem}>
                    <Text style={[styles.metricItemLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>Grid Voltage</Text>
                    <Text style={[styles.metricItemValue, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>232.4 V</Text>
                    <Text style={[styles.metricItemSub, { color: '#059669' }]}>Normal</Text>
                </View>

                <View style={[styles.metricDivider, { backgroundColor: isDark ? '#1E293B' : '#E2E8F0' }]} />

                <View style={styles.metricItem}>
                    <Text style={[styles.metricItemLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>Frequency</Text>
                    <Text style={[styles.metricItemValue, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>50.02 Hz</Text>
                    <Text style={[styles.metricItemSub, { color: '#059669' }]}>Synchronized</Text>
                </View>

                <View style={[styles.metricDivider, { backgroundColor: isDark ? '#1E293B' : '#E2E8F0' }]} />

                <View style={styles.metricItem}>
                    <Text style={[styles.metricItemLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>Current Load</Text>
                    <Text style={[styles.metricItemValue, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>1.24 kW</Text>
                    <Text style={[styles.metricItemSub, { color: isDark ? '#FBBF24' : '#D97706' }]}>PF: 0.98</Text>
                </View>
            </View>
        </View>
    );
}

/**
 * 3. Subtle Floating Energy Accent
 */
export function FloatingElectricSpark({ size = 18, color = '#F59E0B' }) {
    const floatAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const loop = Animated.loop(
            Animated.sequence([
                Animated.timing(floatAnim, {
                    toValue: -3,
                    duration: 1600,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(floatAnim, {
                    toValue: 0,
                    duration: 1600,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
            ])
        );
        loop.start();
        return () => loop.stop();
    }, [floatAnim]);

    return (
        <Animated.View style={{ transform: [{ translateY: floatAnim }] }}>
            <Ionicons name="flash" size={size} color={color} />
        </Animated.View>
    );
}

/**
 * 4. Live Grid Status Waveform Component
 */
export function LiveGridWave({ frequency = '50.04 Hz', voltage = '232.4 V' }) {
    const { colors, isDark } = useTheme();

    return (
        <View
            style={[
                styles.gridWaveCard,
                {
                    backgroundColor: isDark ? '#111827' : '#FFFFFF',
                    borderColor: isDark ? '#1E293B' : '#E2E8F0',
                },
            ]}
        >
            <View style={styles.cardHeader}>
                <View style={styles.headerLeft}>
                    <View style={[styles.iconBadge, { backgroundColor: isDark ? 'rgba(16, 185, 129, 0.12)' : '#ECFDF5' }]}>
                        <Ionicons name="pulse" size={16} color={isDark ? '#34D399' : '#059669'} />
                    </View>
                    <View>
                        <Text style={[styles.cardTitle, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                            Odisha Grid Stability
                        </Text>
                        <Text style={[styles.cardSub, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                            OPTCL Transmission · Eastern Load Dispatch
                        </Text>
                    </View>
                </View>

                <View style={[styles.statusBadge, { backgroundColor: isDark ? 'rgba(16, 185, 129, 0.12)' : '#ECFDF5' }]}>
                    <View style={styles.liveDot} />
                    <Text style={[styles.statusText, { color: isDark ? '#34D399' : '#059669' }]}>
                        STABLE
                    </Text>
                </View>
            </View>

            <View style={styles.telemetryRow}>
                <View style={styles.telemetryItem}>
                    <Text style={[styles.telemetryLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>LINE VOLTAGE</Text>
                    <Text style={[styles.telemetryVal, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>{voltage}</Text>
                </View>
                <View style={[styles.metricDivider, { backgroundColor: isDark ? '#1E293B' : '#E2E8F0' }]} />
                <View style={styles.telemetryItem}>
                    <Text style={[styles.telemetryLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>FREQUENCY</Text>
                    <Text style={[styles.telemetryVal, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>{frequency}</Text>
                </View>
                <View style={[styles.metricDivider, { backgroundColor: isDark ? '#1E293B' : '#E2E8F0' }]} />
                <View style={styles.telemetryItem}>
                    <Text style={[styles.telemetryLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>GRID RESERVE</Text>
                    <Text style={[styles.telemetryVal, { color: '#059669' }]}>+18.4%</Text>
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
    telemetryCard: {
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 1,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 14,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    iconBadge: {
        width: 32,
        height: 32,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardTitle: {
        fontSize: 14,
        fontWeight: '700',
    },
    cardSub: {
        fontSize: 11,
        marginTop: 1,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    liveDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#10B981',
    },
    statusText: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    readingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 14,
        borderRadius: 12,
        borderWidth: 1,
        marginBottom: 14,
    },
    metricLabel: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 0.6,
        marginBottom: 4,
    },
    readingRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 6,
    },
    readingValue: {
        fontSize: 26,
        fontWeight: '800',
        letterSpacing: -0.5,
    },
    readingUnit: {
        fontSize: 14,
        fontWeight: '700',
    },
    meterMeta: {
        alignItems: 'flex-end',
    },
    meterMetaLabel: {
        fontSize: 9,
        fontWeight: '700',
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    meterMetaValue: {
        fontSize: 12,
        fontWeight: '700',
        fontFamily: 'monospace',
    },
    gridMetricsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    metricItem: {
        flex: 1,
        alignItems: 'center',
    },
    metricItemLabel: {
        fontSize: 10,
        fontWeight: '500',
        marginBottom: 3,
    },
    metricItemValue: {
        fontSize: 14,
        fontWeight: '700',
        marginBottom: 2,
    },
    metricItemSub: {
        fontSize: 10,
        fontWeight: '600',
    },
    metricDivider: {
        width: 1,
        height: 28,
    },
    gridWaveCard: {
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 1,
    },
    telemetryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 8,
    },
    telemetryLabel: {
        fontSize: 9,
        fontWeight: '700',
        letterSpacing: 0.5,
        marginBottom: 3,
    },
    telemetryVal: {
        fontSize: 14,
        fontWeight: '800',
    },
});
