import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_URL = 'https://jobapi-production-9bcc.up.railway.app/api';

export default function StatusScreen({ navigation }) {
  const [companies, setCompanies] = useState([]);
  const [stats, setStats] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };
      const [companiesRes, statsRes] = await Promise.all([
        axios.get(`${API_URL}/companies/all`, { headers }),
        axios.get(`${API_URL}/email/stats`, { headers })
      ]);
      setCompanies(companiesRes.data);
      setStats(statsRes.data);
    } catch (error) { console.error(error); }
  };

  useEffect(() => { loadData(); }, []);

  const onRefresh = async () => { setRefreshing(true); await loadData(); setRefreshing(false); };

  const getStatusColor = (status) => {
    switch(status) {
      case 'sent': return { bg: '#D1FAE5', text: '#065F46', icon: '✅' };
      case 'pending': return { bg: '#FEF3C7', text: '#92400E', icon: '⏳' };
      case 'failed': return { bg: '#FEE2E2', text: '#991B1B', icon: '❌' };
      default: return { bg: '#F3F4F6', text: '#6B7280', icon: '⚪' };
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Email Status</Text>

      <View style={styles.statsCard}>
        <Text style={styles.statsText}>{stats}</Text>
      </View>

      <FlatList
        data={companies}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#6366F1']} />}
        renderItem={({ item }) => {
          const status = getStatusColor(item.status);
          return (
            <View style={[styles.card, { borderLeftColor: status.text }]}>
              <View style={styles.cardHeader}>
                <Text style={styles.companyName}>{item.companyName}</Text>
                <View style={[styles.badge, { backgroundColor: status.bg }]}>
                  <Text style={[styles.badgeText, { color: status.text }]}>{status.icon} {item.status.toUpperCase()}</Text>
                </View>
              </View>
              <Text style={styles.detail}>📧 {item.email}</Text>
              <Text style={styles.detail}>💼 {item.jobTitle}</Text>
              {item.sentAt && <Text style={styles.detail}>📅 {new Date(item.sentAt).toLocaleString()}</Text>}
            </View>
          );
        }}
        keyExtractor={item => item.id.toString()}
      />

      <TouchableOpacity style={styles.homeBtn} onPress={() => navigation.navigate('Chat')}>
        <Text style={styles.homeBtnText}>🏠 Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F3F4F6' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12, textAlign: 'center', color: '#1F2937' },
  statsCard: { backgroundColor: '#6366F1', padding: 16, borderRadius: 16, marginBottom: 16 },
  statsText: { color: '#fff', fontSize: 14, fontWeight: '600', textAlign: 'center' },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginVertical: 6, borderLeftWidth: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  companyName: { fontSize: 16, fontWeight: 'bold', color: '#1F2937', flex: 1 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeText: { fontSize: 11, fontWeight: 'bold' },
  detail: { fontSize: 13, color: '#6B7280', marginTop: 3 },
  homeBtn: { backgroundColor: '#6366F1', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  homeBtnText: { color: '#fff', fontSize: 15, fontWeight: 'bold' }
});
