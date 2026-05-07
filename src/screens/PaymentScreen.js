import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Alert
} from 'react-native';
import { saveSetting } from '../services/database';

export default function PaymentScreen({ route, navigation }) {
  const { myToken } = route.params;
  const [paid, setPaid] = useState(false);

  function handlePayment(plan) {
    Alert.alert(
      'Confirm Payment',
      `Pay Rs ${plan.price} for ${plan.title}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Pay via Easypaisa', onPress: () => {
            saveSetting('paid_plan', plan.id);
            saveSetting('paid_at', new Date().toISOString());
            setPaid(true);
            Alert.alert(
              '✅ Payment Successful!',
              `You have unlocked: ${plan.title}`,
              [{ text: 'OK', onPress: () => navigation.goBack() }]
            );
          }
        }
      ]
    );
  }

  const plans = [
    {
      id: 'skip_ads',
      title: 'Skip Ads',
      price: 20,
      description: 'Remove all ads from the app',
      icon: '🚫',
    },
    {
      id: 'priority_ping',
      title: 'Priority Ping',
      price: 20,
      description: `Get notified exactly when token reaches ${myToken - 5}`,
      icon: '🔔',
    },
    {
      id: 'both',
      title: 'Skip Ads + Priority Ping',
      price: 35,
      description: 'Best value — get both features',
      icon: '⭐',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Unlock Features</Text>
      <Text style={styles.subtitle}>Your token: #{myToken}</Text>

      {plans.map(plan => (
        <TouchableOpacity
          key={plan.id}
          style={styles.planCard}
          onPress={() => handlePayment(plan)}
          disabled={paid}
        >
          <Text style={styles.planIcon}>{plan.icon}</Text>
          <View style={styles.planInfo}>
            <Text style={styles.planTitle}>{plan.title}</Text>
            <Text style={styles.planDesc}>{plan.description}</Text>
          </View>
          <View style={styles.priceBox}>
            <Text style={styles.price}>Rs {plan.price}</Text>
          </View>
        </TouchableOpacity>
      ))}

      <View style={styles.easypaisaBox}>
        <Text style={styles.easypaisaTitle}>💚 Pay via Easypaisa</Text>
        <Text style={styles.easypaisaText}>
          Secure mobile payment. No credit card needed.
          Works with any Pakistani mobile number.
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          💡 Free users still get live token updates and ETA.
          Premium just removes ads and adds priority alerts.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a', padding: 16 },
  title: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 4 },
  subtitle: { color: '#888', fontSize: 14, marginBottom: 20 },
  planCard: {
    backgroundColor: '#1a1a2e', borderRadius: 12, padding: 16,
    flexDirection: 'row', alignItems: 'center', marginBottom: 12,
    borderWidth: 1, borderColor: '#333',
  },
  planIcon: { fontSize: 28, marginRight: 12 },
  planInfo: { flex: 1 },
  planTitle: { color: '#fff', fontSize: 15, fontWeight: '600', marginBottom: 2 },
  planDesc: { color: '#888', fontSize: 12 },
  priceBox: {
    backgroundColor: '#e94560', borderRadius: 8,
    paddingHorizontal: 10, paddingVertical: 6,
  },
  price: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  easypaisaBox: {
    backgroundColor: '#0a2a0a', borderRadius: 12, padding: 16,
    marginTop: 8, marginBottom: 12,
  },
  easypaisaTitle: { color: '#4CAF50', fontWeight: 'bold', fontSize: 15, marginBottom: 6 },
  easypaisaText: { color: '#888', fontSize: 13, lineHeight: 20 },
  infoBox: {
    backgroundColor: '#16213e', borderRadius: 12, padding: 14,
  },
  infoText: { color: '#888', fontSize: 12, lineHeight: 20 },
});