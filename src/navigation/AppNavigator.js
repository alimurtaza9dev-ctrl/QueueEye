import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../screens/HomeScreen';
import StreamerScreen from '../screens/StreamerScreen';
import WatcherScreen from '../screens/WatcherScreen';
import PaymentScreen from '../screens/PaymentScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#1a1a2e' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: '🇵🇰 QueueEye' }}
        />
        <Stack.Screen
          name="Streamer"
          component={StreamerScreen}
          options={{ title: '📡 Live Streaming' }}
        />
        <Stack.Screen
          name="Watcher"
          component={WatcherScreen}
          options={{ title: '👁 Watch Queue' }}
        />
        <Stack.Screen
          name="Payment"
          component={PaymentScreen}
          options={{ title: '💳 Payment' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}