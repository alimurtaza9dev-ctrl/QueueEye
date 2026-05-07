import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { TouchableOpacity, Text } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { initDatabase } from './src/services/database';
import { pushTokenToFirebase } from './src/services/firebase';

export default function App() {
  useEffect(() => {
    initDatabase();
  }, []);

  function testFirebase() {
    console.log('Testing Firebase...');
    pushTokenToFirebase('nadra_lahore', 55, 30);
  }

  return (
    <>
      <StatusBar style="light" />
      <TouchableOpacity
        onPress={testFirebase}
        style={{
          position: 'absolute', bottom: 20, right: 20,
          backgroundColor: 'red', padding: 10,
          borderRadius: 8, zIndex: 999
        }}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Test Firebase</Text>
      </TouchableOpacity>
      <AppNavigator />
    </>
  );
}