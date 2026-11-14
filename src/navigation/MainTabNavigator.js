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

// Custom Tab Button with Spring Feedback & Active Pill
function AwesomeTabButton(props) {
    const { item, onPress, onLongPress, colors, isDark } = props || {};
    const focused = Boolean(props?.focused ?? props?.accessibilityState?.selected ?? false);
    const scaleAnim = useRef(new Animated.Value(focused ? 1.05 : 1)).current;

    useEffect(() => {
        Animated.spring(scaleAnim, {
            toValue: focused ? 1.05 : 1,
            friction: 5,
            tension: 50,
            useNativeDriver: true,
        }).start();
    }, [focused, scaleAnim]);

    // Center Action Button (Assistant / AI)
    if (item.isCenter) {
        return (
            <TouchableOpacity
                onPress={onPress}
                onLongPress={onLongPress}
                activeOpacity={0.85}
                style={styles.centerBtnContainer}
            >
                <AnimatedEnergyPulse
                    size={62}
                    color={isDark ? 'rgba(56, 189, 248, 0.45)' : 'rgba(198, 40, 40, 0.35)'}
                    pulseSpeed={1800}
                >
                    <View
                        style={[
                            styles.centerBtn,
                            {
                                backgroundColor: colors.primary,
                                shadowColor: colors.primary,
                            },
                        ]}
                    >
                        <Ionicons name="chatbubbles" size={24} color="#FFFFFF" />
                        <View style={styles.centerAiDot} />
                    </View>
                </AnimatedEnergyPulse>
                <Text
                    style={[
                        styles.centerLabel,
                        { color: focused ? colors.primary : colors.textSecondary },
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
            onLongPress={onLongPress}
            activeOpacity={0.75}
            style={styles.tabBtn}
        >
            <Animated.View
                style={[
                    styles.tabPill,
                    focused && {
                        backgroundColor: colors.navPillBg,
                    },
                    { transform: [{ scale: scaleAnim }] },
                ]}
            >
                <Ionicons
                    name={focused ? item.activeIcon : item.inactiveIcon}
                    size={21}
                    color={focused ? colors.navActiveTint : colors.navInactiveTint}
                />
                {focused && <View style={[styles.activeDot, { backgroundColor: colors.navActiveTint }]} />}
            </Animated.View>
            <Text
                style={[
                    styles.tabLabel,
                    {
                        color: focused ? colors.navActiveTint : colors.navInactiveTint,
                        fontWeight: focused ? '800' : '600',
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
                    height: 68,
                    borderRadius: 28,
                    backgroundColor: colors.navBackground,
                    borderWidth: 1.5,
                    borderColor: colors.navBorder,
                    elevation: 16,
                    shadowColor: '#000000',
                    shadowOffset: { width: 0, height: 6 },
                    shadowOpacity: isDark ? 0.4 : 0.12,
                    shadowRadius: 16,
                    paddingHorizontal: 6,
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    tabBarButton: (props) => (
                        <AwesomeTabButton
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
                        <AwesomeTabButton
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
                        <AwesomeTabButton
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
                        <AwesomeTabButton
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
                        <AwesomeTabButton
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
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    activeDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        position: 'absolute',
        bottom: -2,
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
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 8,
        elevation: 8,
        position: 'relative',
    },
    centerAiDot: {
        position: 'absolute',
        top: 8,
        right: 10,
        width: 7,
        height: 7,
        borderRadius: 3.5,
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
