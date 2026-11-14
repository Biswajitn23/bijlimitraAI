import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import MainTabNavigator from './MainTabNavigator';
import AuthNavigator from './AuthNavigator';

export default function RootNavigator() {
    const { session } = useAuth();

    return (
        <NavigationContainer>
            {session && session.isAuthenticated ? (
                <MainTabNavigator />
            ) : (
                <AuthNavigator />
            )}
        </NavigationContainer>
    );
}
