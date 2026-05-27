import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_URL = 'https://jobapi-production-9bcc.up.railway.app/api';

export default function RegisterScreen({ navigation, setToken }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gmailAppPassword, setGmailAppPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const register = async () => {
    if (!name || !email || !password || !gmailAppPassword) { Alert.alert('Error', 'Please fill required fields (Name, Email, Password, Gmail App Password)'); return; }
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/auth/register`, {
        name, email, password, gmailAppPassword, phone, linkedinUrl, portfolioUrl
      });
      if (response.data.token) {
        await AsyncStorage.setItem('token', response.data.token);
        await AsyncStorage.setItem('userEmail', response.data.email);
        await AsyncStorage.setItem('userName', response.data.name);
        axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
        setToken(response.data.token);
        Alert.alert('Success', `Welcome, ${response.data.name}! Your account is ready.`);
      } else {
        Alert.alert('Error', response.data.message);
      }
    } catch (error) { Alert.alert('Error', 'Registration failed: ' + error.message); }
    setLoading(false);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.logo}>🚀</Text>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Set up your AI Job Assistant</Text>

        <TextInput style={styles.input} placeholder="Full Name *" value={name} onChangeText={setName} />
        <TextInput style={styles.input} placeholder="Email *" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        <TextInput style={styles.input} placeholder="Password *" value={password} onChangeText={setPassword} secureTextEntry />
        <TextInput style={styles.input} placeholder="Gmail App Password * (16 chars)" value={gmailAppPassword} onChangeText={setGmailAppPassword} />
        <TextInput style={styles.input} placeholder="Phone (optional)" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <TextInput style={styles.input} placeholder="LinkedIn URL (optional)" value={linkedinUrl} onChangeText={setLinkedinUrl} autoCapitalize="none" />
        <TextInput style={styles.input} placeholder="Portfolio URL (optional)" value={portfolioUrl} onChangeText={setPortfolioUrl} autoCapitalize="none" />

        <TouchableOpacity style={styles.button} onPress={register} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Create Account</Text>}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.link}>Already have an account? Sign In</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#6366F1' },
  card: { margin: 20, backgroundColor: '#fff', borderRadius: 20, padding: 25, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10 },
  logo: { fontSize: 50, marginBottom: 10 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1F2937', marginBottom: 5 },
  subtitle: { fontSize: 13, color: '#6B7280', marginBottom: 20, textAlign: 'center' },
  input: { width: '100%', height: 45, borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, paddingHorizontal: 12, marginBottom: 12, fontSize: 14, backgroundColor: '#F9FAFB' },
  button: { width: '100%', height: 45, backgroundColor: '#6366F1', borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  link: { color: '#6366F1', marginTop: 15, fontSize: 13 }
});
