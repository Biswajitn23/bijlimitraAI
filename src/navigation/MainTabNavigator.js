import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/home/HomeScreen';
import {
    BillsScreen,
    InsightsScreen,
    AssistantScreen,
    ProfileScreen,
} from '../screens/FeatureScreens';

import colors from '../theme/colors';

const Tab = createBottomTabNavigator();

const tabIcons = {
    Home: ['home', 'home-outline'],
    Bills: ['document-text', 'document-text-outline'],
    Insights: ['stats-chart', 'stats-chart-outline'],
    Assistant: ['chatbubbles', 'chatbubbles-outline'],
    Profile: ['person-circle', 'person-circle-outline'],
};

export default function MainTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ focused, color, size }) => {
                    const icons = tabIcons[route.name];

                    return (
                        <Ionicons
                            name={focused ? icons[0] : icons[1]}
                            size={size}
                            color={color}
                        />
                    );
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textSecondary,
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '600',
                    marginBottom: 3,
                },
                tabBarStyle: {
                    height: 66,
                    paddingTop: 8,
                    paddingBottom: 7,
                    backgroundColor: colors.surface,
                    borderTopColor: colors.border,
                    elevation: 8,
                },
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Bills" component={BillsScreen} />
            <Tab.Screen name="Insights" component={InsightsScreen} />
            <Tab.Screen name="Assistant" component={AssistantScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
}