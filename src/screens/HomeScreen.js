import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, FlatList,
  StyleSheet, TextInput, Alert
} from 'react-native';
import { OFFICES } from '../services/firebase';
import { getHistory } from '../services/database';
import { useFocusEffect } from '@react-navigation/native';

export default function HomeScreen({ navigation }) {
  const [myToken, setMyToken] = useState('');
  const [selectedOffice, setSelectedOffice] = useState(null);
  const [history, setHistory] = useState([]);

  useFocusEffect(
    React.useCallback(() => {
      async function loadHistory() {
        const h = await getHistory();
        setHistory(h);
      }
      loadHistory();
    }, [])
  );

  function handleWatcher() {
    if (!selectedOffice) return Alert.alert('Select an office first!');
    if (!myToken || isNaN(myToken)) return Alert.alert('Enter your token number!');
    navigation.navigate('Watcher', {
      officeId: selectedOffice.id,
      officeName: selectedOffice.name,
      myToken: parseInt(myToken),
    });
  }

  function handleStreamer() {
    if (!selectedOffice) return Alert.alert('Select an office first!');
    navigation.navigate('Streamer', {
      officeId: selectedOffice.id,
      officeName: selectedOffice.name,
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Office</Text>

      {OFFICES.map(office => (
        <TouchableOpacity
          key={office.id}
          style={[
            styles.officeCard,
            selectedOffice?.id === office.id && styles.officeCardSelected
          ]}
          onPress={() => setSelectedOffice(office)}
        >
          <Text style={styles.officeName}>{office.name}</Text>
          <Text style={styles.officeLocation}>📍 {office.location}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Your Token Number</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 195"
        placeholderTextColor="#888"
        keyboardType="numeric"
        value={myToken}
        onChangeText={setMyToken}
      />

      <TouchableOpacity style={styles.btnWatcher} onPress={handleWatcher}>
        <Text style={styles.btnText}>👁 Watch My Queue</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btnStreamer} onPress={handleStreamer}>
        <Text style={styles.btnText}>📡 Start Streaming (Earn Rs 50)</Text>
      </TouchableOpacity>

      {history.length > 0 && (
        <>
          <Text style={styles.label}>Recent History</Text>
          <FlatList
            data={history}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.historyItem}>
                <Text style={styles.historyText}>{item.office_name}</Text>
                <Text style={styles.historyToken}>Token #{item.token_number}</Text>
              </View>
            )}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a', padding: 16 },
  title: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  officeCard: {
    backgroundColor: '#1a1a2e', borderRadius: 10, padding: 14,
    marginBottom: 8, borderWidth: 1, borderColor: '#333',
  },
  officeCardSelected: { borderColor: '#e94560', backgroundColor: '#16213e' },
  officeName: { color: '#fff', fontSize: 15, fontWeight: '600' },
  officeLocation: { color: '#888', fontSize: 12, marginTop: 2 },
  label: { color: '#aaa', fontSize: 14, marginTop: 16, marginBottom: 6 },
  input: {
    backgroundColor: '#1a1a2e', color: '#fff', borderRadius: 8,
    padding: 12, fontSize: 16, borderWidth: 1, borderColor: '#333',
  },
  btnWatcher: {
    backgroundColor: '#e94560', borderRadius: 10,
    padding: 14, alignItems: 'center', marginTop: 12,
  },
  btnStreamer: {
    backgroundColor: '#0f3460', borderRadius: 10,
    padding: 14, alignItems: 'center', marginTop: 10,
  },
  btnText: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  historyItem: {
    flexDirection: 'row', justifyContent: 'space-between',
    backgroundColor: '#1a1a2e', padding: 10, borderRadius: 8, marginTop: 6,
  },
  historyText: { color: '#aaa', fontSize: 13 },
  historyToken: { color: '#e94560', fontSize: 13, fontWeight: 'bold' },
});