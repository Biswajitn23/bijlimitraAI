import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/home/HomeScreen';
import {
    BillsScreen,
    InsightsScreen,
    AssistantScreen,
    ProfileScreen,
} from '../screens/FeatureScreens';

import { useTheme } from '../context/ThemeContext';
import { AnimatedEnergyPulse } from '../components/EnergyGraphics';

const Tab = createBottomTabNavigator();

// Awesome Animated Tab Button with Lift, Scale & Glow Capsule
function AnimatedAwesomeTabButton(props) {
    const { colors: themeColors, isDark: themeIsDark } = useTheme();
    const safeProps = props || {};
    const item = safeProps.item;
    const onPress = safeProps.onPress;
    const onLongPress = safeProps.onLongPress;
    const colors = safeProps.colors || themeColors;
    const isDark = safeProps.isDark !== undefined ? safeProps.isDark : themeIsDark;

    // React Navigation v7 passes 'aria-selected' to tabBarButton
    const rawSelected =
        safeProps['aria-selected'] ??
        safeProps.accessibilityState?.selected ??
        safeProps.focused;
    const focused = rawSelected === true || rawSelected === 'true';

    // Dynamic animation values
    const scaleAnim = useRef(new Animated.Value(focused ? 1.08 : 1)).current;
    const translateYAnim = useRef(new Animated.Value(focused ? -5 : 0)).current;
    const glowAnim = useRef(new Animated.Value(focused ? 1 : 0)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.spring(scaleAnim, {
                toValue: focused ? 1.08 : 1,
                friction: 5,
                tension: 70,
                useNativeDriver: true,
            }),
            Animated.spring(translateYAnim, {
                toValue: focused ? -5 : 0,
                friction: 6,
                tension: 80,
                useNativeDriver: true,
            }),
            Animated.timing(glowAnim, {
                toValue: focused ? 1 : 0,
                duration: 220,
                useNativeDriver: true,
            }),
        ]).start();
    }, [focused, scaleAnim, translateYAnim, glowAnim]);

    if (!item) return null;

    // Center Action Button (Bijli AI Assistant)
    if (item.isCenter) {
        return (
            <TouchableOpacity
                onPress={onPress}
                activeOpacity={0.85}
                style={styles.centerBtnContainer}
            >
                <AnimatedEnergyPulse
                    size={focused ? 68 : 60}
                    color={
                        focused
                            ? (isDark ? 'rgba(56, 189, 248, 0.5)' : 'rgba(37, 99, 235, 0.35)')
                            : (isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(37, 99, 235, 0.15)')
                    }
                    pulseSpeed={focused ? 1200 : 1800}
                >
                    <Animated.View
                        style={[
                            styles.centerBtn,
                            {
                                backgroundColor: colors.primary,
                                shadowColor: colors.primary,
                                transform: [{ scale: scaleAnim }, { translateY: translateYAnim }],
                                borderColor: focused ? '#FACC15' : 'rgba(255, 255, 255, 0.4)',
                                borderWidth: focused ? 2 : 1.5,
                            },
                        ]}
                    >
                        <Ionicons name="chatbubbles" size={24} color="#FFFFFF" />
                        <View
                            style={[
                                styles.centerAiDot,
                                focused && { backgroundColor: '#FACC15', transform: [{ scale: 1.2 }] },
                            ]}
                        />
                    </Animated.View>
                </AnimatedEnergyPulse>
                <Text
                    style={[
                        styles.centerLabel,
                        {
                            color: focused ? colors.primary : colors.textSecondary,
                            fontWeight: focused ? '900' : '700',
                        },
                    ]}
                >
                    Bijli AI
                </Text>
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.7}
            style={styles.tabBtn}
        >
            <Animated.View
                style={[
                    styles.tabPill,
                    focused && [
                        styles.tabPillActive,
                        {
                            backgroundColor: colors.navPillBg,
                            borderColor: colors.navActiveTint,
                            shadowColor: colors.navActiveTint,
                        },
                    ],
                    {
                        transform: [{ scale: scaleAnim }, { translateY: translateYAnim }],
                    },
                ]}
            >
                <Ionicons
                    name={focused ? item.activeIcon : item.inactiveIcon}
                    size={focused ? 23 : 20}
                    color={focused ? colors.navActiveTint : colors.navInactiveTint}
                />

                {/* Animated Glowing Active Under-Dot */}
                {focused && (
                    <Animated.View
                        style={[
                            styles.activeDot,
                            {
                                backgroundColor: colors.navActiveTint,
                                opacity: glowAnim,
                            },
                        ]}
                    />
                )}
            </Animated.View>

            <Text
                style={[
                    styles.tabLabel,
                    {
                        color: focused ? colors.navActiveTint : colors.navInactiveTint,
                        fontWeight: focused ? '900' : '600',
                    },
                ]}
            >
                {item.label}
            </Text>
        </TouchableOpacity>
    );
}

export default function MainTabNavigator() {
    const { colors, isDark } = useTheme();

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: {
                    position: 'absolute',
                    bottom: 14,
                    left: 12,
                    right: 12,
                    height: 70,
                    borderRadius: 30,
                    backgroundColor: colors.navBackground,
                    borderWidth: 1.5,
                    borderColor: colors.navBorder,
                    elevation: 18,
                    shadowColor: isDark ? '#38BDF8' : '#000000',
                    shadowOffset: { width: 0, height: 6 },
                    shadowOpacity: isDark ? 0.3 : 0.12,
                    shadowRadius: 18,
                    paddingHorizontal: 6,
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    tabBarButton: (props) => (
                        <AnimatedAwesomeTabButton
                            {...props}
                            item={{
                                label: 'Home',
                                activeIcon: 'flash',
                                inactiveIcon: 'flash-outline',
                            }}
                            colors={colors}
                            isDark={isDark}
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="Bills"
                component={BillsScreen}
                options={{
                    tabBarButton: (props) => (
                        <AnimatedAwesomeTabButton
                            {...props}
                            item={{
                                label: 'Bills',
                                activeIcon: 'receipt',
                                inactiveIcon: 'receipt-outline',
                            }}
                            colors={colors}
                            isDark={isDark}
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="Assistant"
                component={AssistantScreen}
                options={{
                    tabBarButton: (props) => (
                        <AnimatedAwesomeTabButton
                            {...props}
                            item={{
                                label: 'Bijli AI',
                                isCenter: true,
                            }}
                            colors={colors}
                            isDark={isDark}
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="Insights"
                component={InsightsScreen}
                options={{
                    tabBarButton: (props) => (
                        <AnimatedAwesomeTabButton
                            {...props}
                            item={{
                                label: 'Insights',
                                activeIcon: 'stats-chart',
                                inactiveIcon: 'stats-chart-outline',
                            }}
                            colors={colors}
                            isDark={isDark}
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarButton: (props) => (
                        <AnimatedAwesomeTabButton
                            {...props}
                            item={{
                                label: 'Profile',
                                activeIcon: 'person-circle',
                                inactiveIcon: 'person-circle-outline',
                            }}
                            colors={colors}
                            isDark={isDark}
                        />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    tabBtn: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 4,
    },
    tabPill: {
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        minWidth: 42,
        minHeight: 32,
    },
    tabPillActive: {
        paddingHorizontal: 14,
        paddingVertical: 5,
        borderWidth: 1.5,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 5,
        elevation: 3,
    },
    activeDot: {
        width: 14,
        height: 3,
        borderRadius: 2,
        position: 'absolute',
        bottom: 2,
    },
    tabLabel: {
        fontSize: 10,
        marginTop: 2,
        letterSpacing: -0.2,
    },
    centerBtnContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        top: -16,
    },
    centerBtn: {
        width: 52,
        height: 52,
        borderRadius: 26,
        alignItems: 'center',
        justifyContent: 'center',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 10,
        position: 'relative',
    },
    centerAiDot: {
        position: 'absolute',
        top: 7,
        right: 9,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#FACC15',
        borderWidth: 1.5,
        borderColor: '#FFFFFF',
    },
    centerLabel: {
        fontSize: 10,
        fontWeight: '800',
        marginTop: 4,
    },
});
