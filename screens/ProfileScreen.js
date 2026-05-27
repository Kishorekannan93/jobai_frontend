import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_URL = 'https://jobapi-production-9bcc.up.railway.app/api';

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => { loadProfile(); }, []);

  const loadProfile = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const response = await axios.get(`${API_URL}/user/profile`, { headers: { Authorization: `Bearer ${token}` } });
      setUser(response.data);
    } catch (error) { Alert.alert('Error', 'Failed to load profile'); }
  };

  const logout = async () => {
    await AsyncStorage.clear();
    axios.defaults.headers.common['Authorization'] = '';
    navigation.navigate('Login');
  };

  if (!user) return <View style={styles.container}><Text>Loading...</Text></View>;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>👤 My Profile</Text>

      <View style={styles.card}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{user.name?.charAt(0).toUpperCase()}</Text></View>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>📞 Contact Info</Text>
        <Text style={styles.infoRow}>Phone: {user.phone || 'Not added'}</Text>
        <Text style={styles.infoRow}>LinkedIn: {user.linkedinUrl || 'Not added'}</Text>
        <Text style={styles.infoRow}>Portfolio: {user.portfolioUrl || 'Not added'}</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>🔐 Email Settings</Text>
        <Text style={styles.infoRow}>Gmail App Password: {user.gmailAppPassword ? '✅ Configured' : '❌ Not set'}</Text>
        <Text style={styles.hint}>Your Gmail is used to send job application emails</Text>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>🚪 Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F3F4F6' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, textAlign: 'center', color: '#1F2937' },
  card: { backgroundColor: '#fff', borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#6366F1', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  avatarText: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  name: { fontSize: 22, fontWeight: 'bold', color: '#1F2937' },
  email: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  infoCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 12 },
  infoTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 10 },
  infoRow: { fontSize: 14, color: '#4B5563', marginVertical: 4 },
  hint: { fontSize: 12, color: '#9CA3AF', marginTop: 8, fontStyle: 'italic' },
  logoutBtn: { backgroundColor: '#EF4444', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  logoutText: { color: '#fff', fontSize: 15, fontWeight: 'bold' }
});
