import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Alert
} from 'react-native';
import { watchLiveToken } from '../services/firebase';
import { calcETA, getCrowdWarning } from '../services/eta';
import { saveMyToken, saveHistory } from '../services/database';

export default function WatcherScreen({ route, navigation }) {
  const { officeId, officeName, myToken } = route.params;
  const [liveData, setLiveData] = useState(null);
  const [pingSet, setPingSet] = useState(false);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    console.log('WatcherScreen mounted, watching:', officeId);
    
    saveMyToken(officeId, officeName, myToken, myToken - 10);

    const unsubscribe = watchLiveToken(officeId, (data) => {
      console.log('Live data received:', JSON.stringify(data));
      setConnected(true);
      setLiveData(data);
      if (data?.currentToken) {
        saveHistory(officeName, data.currentToken);
      }
    });

    return () => {
      console.log('WatcherScreen unmounted');
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  const currentToken = liveData?.currentToken ?? null;
  const crowdSize = liveData?.crowdSize ?? null;
  const isStreamerActive = liveData?.streamerActive ?? false;
  const eta = calcETA(myToken, currentToken);
  const crowdWarning = getCrowdWarning(crowdSize);

  function handlePing() {
    saveMyToken(officeId, officeName, myToken, myToken - 5);
    setPingSet(true);
    Alert.alert('Ping Set!', `We will alert you when token reaches ${myToken - 5}`);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.officeName}>{officeName}</Text>

      {!connected && (
        <View style={styles.warningBanner}>
          <Text style={styles.warningText}>🔄 Connecting to Firebase...</Text>
        </View>
      )}

      {connected && !isStreamerActive && (
        <View style={styles.warningBanner}>
          <Text style={styles.warningText}>⚠️ No streamer active. Data may be old.</Text>
        </View>
      )}

      <View style={styles.tokenBox}>
        <Text style={styles.nowServing}>Now Serving</Text>
        <Text style={styles.currentToken}>
          {currentToken ?? '---'}
        </Text>
        {isStreamerActive && (
          <View style={styles.liveBadge}>
            <Text style={styles.liveText}>🔴 LIVE</Text>
          </View>
        )}
      </View>

      <View style={styles.myTokenBox}>
        <Text style={styles.myTokenLabel}>Your Token</Text>
        <Text style={styles.myTokenNum}>#{myToken}</Text>
      </View>

      <View style={styles.etaBox}>
        <Text style={styles.etaText}>{eta}</Text>
      </View>

      {crowdWarning && (
        <View style={styles.crowdBox}>
          <Text style={styles.crowdText}>{crowdWarning}</Text>
        </View>
      )}

      {crowdSize && (
        <Text style={styles.crowdCount}>
          👥 Estimated crowd: {crowdSize} people
        </Text>
      )}

      <TouchableOpacity
        style={[styles.pingBtn, pingSet && styles.pingBtnDone]}
        onPress={handlePing}
        disabled={pingSet}
      >
        <Text style={styles.pingBtnText}>
          {pingSet ? '✅ Ping Set!' : '🔔 Ping Me 10 Tokens Before'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.payBtn}
        onPress={() => navigation.navigate('Payment', { officeId, myToken })}
      >
        <Text style={styles.payBtnText}>⚡ Rs 20 — Skip Ads & Get Priority Ping</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a', padding: 16, alignItems: 'center' },
  officeName: { color: '#aaa', fontSize: 14, marginBottom: 16, marginTop: 8 },
  warningBanner: {
    backgroundColor: '#3a1a00', borderRadius: 8, padding: 10,
    width: '100%', marginBottom: 12,
  },
  warningText: { color: '#ff9900', textAlign: 'center', fontSize: 13 },
  tokenBox: {
    backgroundColor: '#1a1a2e', borderRadius: 20, padding: 30,
    alignItems: 'center', width: '100%', marginBottom: 16,
    borderWidth: 1, borderColor: '#e94560',
  },
  nowServing: { color: '#aaa', fontSize: 16, marginBottom: 8 },
  currentToken: { color: '#e94560', fontSize: 80, fontWeight: 'bold', lineHeight: 90 },
  liveBadge: {
    backgroundColor: '#e94560', borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 4, marginTop: 8,
  },
  liveText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  myTokenBox: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    marginBottom: 16,
  },
  myTokenLabel: { color: '#aaa', fontSize: 16 },
  myTokenNum: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  etaBox: {
    backgroundColor: '#16213e', borderRadius: 12, padding: 16,
    width: '100%', marginBottom: 12,
  },
  etaText: { color: '#fff', fontSize: 16, textAlign: 'center', fontWeight: '600' },
  crowdBox: {
    backgroundColor: '#1a1a2e', borderRadius: 12, padding: 12,
    width: '100%', marginBottom: 8,
  },
  crowdText: { color: '#fff', fontSize: 14, textAlign: 'center' },
  crowdCount: { color: '#888', fontSize: 13, marginBottom: 16 },
  pingBtn: {
    backgroundColor: '#0f3460', borderRadius: 10, padding: 14,
    width: '100%', alignItems: 'center', marginBottom: 10,
  },
  pingBtnDone: { backgroundColor: '#1a4a1a' },
  pingBtnText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  payBtn: {
    backgroundColor: '#e94560', borderRadius: 10, padding: 14,
    width: '100%', alignItems: 'center',
  },
  payBtnText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
});