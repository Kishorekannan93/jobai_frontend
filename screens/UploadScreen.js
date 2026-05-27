import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView, Platform, Modal } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_URL = 'https://jobapi-production-9bcc.up.railway.app/api';

export default function UploadScreen({ navigation }) {
  const [excelFile, setExcelFile] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');
  const [result, setResult] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successData, setSuccessData] = useState(null);

  const handleExcelSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setExcelFile({ name: file.name, file: file });
      setUploadStatus(`📊 Excel: ${file.name}`);
    }
  };

  const handleResumeSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setResumeFile({ name: file.name, file: file });
      setUploadStatus(prev => `${prev} | 📄 Resume: ${file.name}`);
    }
  };

  const uploadExcel = async () => {
    if (!excelFile) { Alert.alert('Error', 'Select Excel file'); return; }
    setLoading(true); setUploadStatus('⬆️ Uploading companies...');
    const formData = new FormData();
    formData.append('file', excelFile.file);
    try {
      const token = await AsyncStorage.getItem('token');
      const response = await axios.post(`${API_URL}/companies/upload-excel`, formData, {
        headers: { 'Content-Type': 'multipart/form-data', 'Authorization': `Bearer ${token}` }
      });
      setUploadStatus(`✅ ${response.data.count} companies saved!`);
      Alert.alert('Success', `${response.data.count} companies imported!`);
    } catch (error) { setUploadStatus('❌ Upload failed'); Alert.alert('Error', error.message); }
    setLoading(false);
  };

  const sendEmails = async () => {
    if (!resumeFile) { Alert.alert('Error', 'Select resume PDF'); return; }
    setLoading(true); setUploadStatus('🚀 AI generating emails & sending...');
    const formData = new FormData();
    formData.append('resume', resumeFile.file);
    try {
      const token = await AsyncStorage.getItem('token');
      const response = await axios.post(`${API_URL}/email/send-bulk`, formData, {
        headers: { 'Content-Type': 'multipart/form-data', 'Authorization': `Bearer ${token}` },
        timeout: 180000
      });
      setResult(response.data);
      const successCount = response.data.filter(r => r.status === 'SUCCESS').length;
      setSuccessData({ count: successCount, total: response.data.length });
      setShowSuccess(true);
      setUploadStatus(`✅ ${successCount}/${response.data.length} emails sent!`);
    } catch (error) { setUploadStatus('❌ Failed'); Alert.alert('Error', error.message); }
    setLoading(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📤 Upload & Send</Text>

      {uploadStatus ? (
        <View style={[styles.statusBox, uploadStatus.includes('✅') ? styles.successBox : uploadStatus.includes('❌') ? styles.errorBox : styles.infoBox]}>
          <Text style={styles.statusText}>{uploadStatus}</Text>
        </View>
      ) : null}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1️⃣ Company Excel</Text>
        {Platform.OS === 'web' ? (
          <input type="file" accept=".xlsx,.xls,.csv" onChange={handleExcelSelect} style={styles.webInput} />
        ) : null}
        {excelFile && <View style={styles.fileTag}><Text style={styles.fileTagText}>✅ {excelFile.name}</Text></View>}
        <TouchableOpacity style={[styles.btn, styles.btnGreen, !excelFile && styles.disabled]} onPress={uploadExcel} disabled={!excelFile || loading}>
          <Text style={styles.btnText}>⬆️ Save to Database</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>2️⃣ Resume PDF</Text>
        {Platform.OS === 'web' ? (
          <input type="file" accept=".pdf" onChange={handleResumeSelect} style={styles.webInput} />
        ) : null}
        {resumeFile && <View style={styles.fileTag}><Text style={styles.fileTagText}>✅ {resumeFile.name}</Text></View>}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>3️⃣ Send Bulk Emails</Text>
        <TouchableOpacity style={[styles.btn, styles.btnOrange, (!resumeFile || !excelFile) && styles.disabled]} onPress={sendEmails} disabled={!resumeFile || !excelFile || loading}>
          <Text style={styles.btnText}>🚀 Send with AI</Text>
        </TouchableOpacity>
      </View>

      {loading && (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#6366F1" />
          <Text style={styles.loadingText}>AI is writing personalized emails... Please wait ⏳</Text>
        </View>
      )}

      {/* Results */}
      {result && (
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>📊 Results</Text>
          {result.map((item, i) => (
            <View key={i} style={styles.resultItem}>
              <Text style={{ color: item.status === 'SUCCESS' ? '#10B981' : '#EF4444', fontWeight: 'bold' }}>
                {item.status === 'SUCCESS' ? '✅' : '❌'} {item.companyName}
              </Text>
              <Text style={styles.resultMsg}>{item.message}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Success Popup Modal */}
      <Modal visible={showSuccess} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalEmoji}>🎉</Text>
            <Text style={styles.modalTitle}>Success!</Text>
            <Text style={styles.modalText}>
              {successData?.count || 0} of {successData?.total || 0} emails sent successfully!
            </Text>
            <Text style={styles.modalSub}>Check your inbox for confirmation.</Text>
            <TouchableOpacity 
              style={styles.modalBtn} 
              onPress={() => { setShowSuccess(false); navigation.navigate('Chat'); }}
            >
              <Text style={styles.modalBtnText}>🏠 Return to Home</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.modalBtn, {backgroundColor: '#10B981', marginTop: 10}]} 
              onPress={() => { setShowSuccess(false); navigation.navigate('Status'); }}
            >
              <Text style={styles.modalBtnText}>📊 View Status</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F3F4F6' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, textAlign: 'center', color: '#1F2937' },
  statusBox: { padding: 12, borderRadius: 12, marginBottom: 16 },
  successBox: { backgroundColor: '#D1FAE5' },
  errorBox: { backgroundColor: '#FEE2E2' },
  infoBox: { backgroundColor: '#DBEAFE' },
  statusText: { fontSize: 13, fontWeight: '600', textAlign: 'center' },
  section: { marginBottom: 16, padding: 16, backgroundColor: '#fff', borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 12, color: '#374151' },
  webInput: { width: '100%', padding: 8, marginBottom: 8 },
  fileTag: { backgroundColor: '#D1FAE5', padding: 8, borderRadius: 8, marginBottom: 8 },
  fileTagText: { color: '#065F46', fontSize: 13 },
  btn: { padding: 14, borderRadius: 12, alignItems: 'center' },
  btnGreen: { backgroundColor: '#10B981' },
  btnOrange: { backgroundColor: '#F59E0B' },
  btnText: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  disabled: { opacity: 0.4 },
  loadingBox: { alignItems: 'center', marginVertical: 20 },
  loadingText: { marginTop: 10, color: '#6B7280', fontSize: 14 },
  resultBox: { marginTop: 16, padding: 16, backgroundColor: '#fff', borderRadius: 16 },
  resultTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  resultItem: { marginVertical: 4, padding: 8, backgroundColor: '#F9FAFB', borderRadius: 8 },
  resultMsg: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { width: '85%', backgroundColor: '#fff', borderRadius: 24, padding: 28, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 20 }, shadowOpacity: 0.3, shadowRadius: 30 },
  modalEmoji: { fontSize: 60, marginBottom: 10 },
  modalTitle: { fontSize: 24, fontWeight: 'bold', color: '#1F2937', marginBottom: 8 },
  modalText: { fontSize: 16, color: '#374151', textAlign: 'center', marginBottom: 4 },
  modalSub: { fontSize: 13, color: '#6B7280', marginBottom: 20 },
  modalBtn: { width: '100%', padding: 14, backgroundColor: '#6366F1', borderRadius: 12, alignItems: 'center' },
  modalBtnText: { color: '#fff', fontSize: 15, fontWeight: 'bold' }
});
