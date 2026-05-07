import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Alert
} from 'react-native';
import { pushTokenToFirebase, stopStreaming } from '../services/firebase';

export default function StreamerScreen({ route, navigation }) {
  const { officeId, officeName } = route.params;
  const [isStreaming, setIsStreaming] = useState(false);
  const [currentToken, setCurrentToken] = useState(null);
  const [crowdSize, setCrowdSize] = useState(0);
  const [earnings, setEarnings] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const intervalRef = useRef(null);
  const timerRef = useRef(null);
  const isStreamingRef = useRef(false);

  function startStreaming() {
    Alert.alert(
      'Start Streaming',
      `You will earn Rs 50 for every 2 hours you stream the token screen at ${officeName}. Point your camera at the token display screen.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Start', onPress: () => {
            isStreamingRef.current = true;
            setIsStreaming(true);

            let token = Math.floor(Math.random() * 50) + 1;
            let crowd = Math.floor(Math.random() * 60) + 10;

            setCurrentToken(token);
            setCrowdSize(crowd);
            pushTokenToFirebase(officeId, token, crowd);

            intervalRef.current = setInterval(() => {
              if (!isStreamingRef.current) return;
              token = token + Math.floor(Math.random() * 2);
              crowd = Math.max(0, crowd - Math.floor(Math.random() * 3));
              setCurrentToken(token);
              setCrowdSize(crowd);
              pushTokenToFirebase(officeId, token, crowd);
            }, 5000);

            timerRef.current = setInterval(() => {
              if (!isStreamingRef.current) return;
              setMinutes(m => {
                const newM = m + 1;
                setEarnings(Math.floor(newM / 120) * 50);
                return newM;
              });
            }, 60000);
          }
        }
      ]
    );
  }

  function stopStream() {
    isStreamingRef.current = false;
    clearInterval(intervalRef.current);
    clearInterval(timerRef.current);
    stopStreaming(officeId);
    setIsStreaming(false);
    Alert.alert(
      'Streaming Stopped',
      `You streamed for ${minutes} minutes.\nEarnings: Rs ${earnings}`,
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.officeName}>{officeName}</Text>

      <View style={styles.cameraBox}>
        {isStreaming ? (
          <>
            <Text style={styles.cameraIcon}>📷</Text>
            <Text style={styles.cameraText}>Camera Active</Text>
            <Text style={styles.cameraSubText}>Streaming live token data</Text>
          </>
        ) : (
          <>
            <Text style={styles.cameraIcon}>📵</Text>
            <Text style={styles.cameraText}>Camera Inactive</Text>
          </>
        )}
      </View>

      {isStreaming && (
        <>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Now Serving</Text>
              <Text style={styles.statValue}>{currentToken ?? '---'}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Crowd Size</Text>
              <Text style={styles.statValue}>~{crowdSize}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Minutes</Text>
              <Text style={styles.statValue}>{minutes}</Text>
            </View>
          </View>

          <View style={styles.earningsBox}>
            <Text style={styles.earningsLabel}>💰 Earnings so far</Text>
            <Text style={styles.earningsValue}>Rs {earnings}</Text>
            <Text style={styles.earningsSub}>Rs 50 per 2 hours via Easypaisa</Text>
          </View>

          <View style={styles.liveBanner}>
            <Text style={styles.liveText}>🔴 LIVE — Streaming to all watchers</Text>
          </View>
        </>
      )}

      {!isStreaming ? (
        <TouchableOpacity style={styles.startBtn} onPress={startStreaming}>
          <Text style={styles.btnText}>🎥 Start Streaming</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.stopBtn} onPress={stopStream}>
          <Text style={styles.btnText}>⏹ Stop Streaming</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.instructions}>
        Instructions:{'\n'}
        1. Stand in front of the token display screen{'\n'}
        2. Tap Start Streaming{'\n'}
        3. Keep phone steady and screen visible{'\n'}
        4. Earn Rs 50 every 2 hours automatically
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a', padding: 16 },
  officeName: { color: '#aaa', textAlign: 'center', fontSize: 14, marginBottom: 16 },
  cameraBox: {
    backgroundColor: '#1a1a2e', borderRadius: 16, height: 200,
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
    borderWidth: 1, borderColor: '#333',
  },
  cameraIcon: { fontSize: 48, marginBottom: 8 },
  cameraText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  cameraSubText: { color: '#888', fontSize: 13, marginTop: 4 },
  statsRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  statBox: {
    flex: 1, backgroundColor: '#1a1a2e', borderRadius: 10,
    padding: 12, alignItems: 'center',
  },
  statLabel: { color: '#888', fontSize: 11, marginBottom: 4 },
  statValue: { color: '#e94560', fontSize: 22, fontWeight: 'bold' },
  earningsBox: {
    backgroundColor: '#0f3460', borderRadius: 12, padding: 16,
    alignItems: 'center', marginBottom: 12,
  },
  earningsLabel: { color: '#aaa', fontSize: 13 },
  earningsValue: { color: '#FFD700', fontSize: 36, fontWeight: 'bold' },
  earningsSub: { color: '#888', fontSize: 11, marginTop: 4 },
  liveBanner: {
    backgroundColor: '#3a0a0a', borderRadius: 8, padding: 10,
    alignItems: 'center', marginBottom: 12,
  },
  liveText: { color: '#e94560', fontWeight: 'bold', fontSize: 14 },
  startBtn: {
    backgroundColor: '#e94560', borderRadius: 10,
    padding: 16, alignItems: 'center', marginBottom: 16,
  },
  stopBtn: {
    backgroundColor: '#333', borderRadius: 10,
    padding: 16, alignItems: 'center', marginBottom: 16,
  },
  btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  instructions: { color: '#555', fontSize: 12, lineHeight: 22, marginTop: 8 },
});