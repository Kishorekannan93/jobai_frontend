// import React, { useState, useRef, useEffect } from 'react';
// import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import axios from 'axios';

// const API_URL = 'https://jobapi-production-9bcc.up.railway.app/:8080/api';

// export default function ChatScreen({ navigation }) {
//  const [messages, setMessages] = useState([
//   { 
//     id: 1, 
//     text: `👋 Welcome! I am your AI Job Assistant.

// I can help you:
// • Upload company Excel file
// • Analyze your resume
// • Generate personalized emails
// • Send bulk applications

// Type "start" to begin!`, 
//     sender: 'bot', 
//     time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
//   }
// ]);
//   const [inputText, setInputText] = useState('');
//   const [userName, setUserName] = useState('');
//   const flatListRef = useRef(null);

//   useEffect(() => {
//     loadUser();
//     setupAxios();
//   }, []);

//   const loadUser = async () => {
//     const name = await AsyncStorage.getItem('userName');
//     setUserName(name || 'User');
//   };

//   const setupAxios = async () => {
//     const token = await AsyncStorage.getItem('token');
//     if (token) axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//   };

//   const sendMessage = async () => {
//     if (!inputText.trim()) return;
//     const userMsg = { id: Date.now(), text: inputText, sender: 'user', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
//     setMessages(prev => [...prev, userMsg]);
//     setInputText('');

//     try {
//       const response = await axios.post(`${API_URL}/chat/message`, { message: inputText });
//       const botMsg = { id: Date.now() + 1, text: response.data.reply, sender: 'bot', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
//       setMessages(prev => [...prev, botMsg]);
//     } catch (error) {
//       const botMsg = { id: Date.now() + 1, text: '❌ Server error. Please check connection.', sender: 'bot', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
//       setMessages(prev => [...prev, botMsg]);
//     }
//     setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
//   };

//   const logout = async () => {
//     await AsyncStorage.clear();
//     axios.defaults.headers.common['Authorization'] = '';
//     setToken(null);
//     navigation.navigate('Login');
//   };

//   return (
//     <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : null}>
//       <View style={styles.header}>
//         <View>
//           <Text style={styles.headerTitle}>AI Job Assistant</Text>
//           <Text style={styles.headerSub}>Hi, {userName} 👋</Text>
//         </View>
//         <View style={styles.headerButtons}>
//           <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('Upload')}>
//             <Text style={styles.navButtonText}>📤 Upload</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('Status')}>
//             <Text style={styles.navButtonText}>📊 Status</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={[styles.navButton, {backgroundColor: '#EF4444'}]} onPress={logout}>
//             <Text style={styles.navButtonText}>🚪</Text>
//           </TouchableOpacity>
//         </View>
//       </View>

//       <FlatList
//         ref={flatListRef}
//         data={messages}
//         style={styles.messageList}
//         renderItem={({ item }) => (
//           <View style={[styles.messageRow, item.sender === 'user' ? styles.userRow : styles.botRow]}>
//             <View style={[styles.messageBubble, item.sender === 'user' ? styles.userBubble : styles.botBubble]}>
//               <Text style={item.sender === 'user' ? styles.userText : styles.botText}>{item.text}</Text>
//               <Text style={styles.timeText}>{item.time}</Text>
//             </View>
//           </View>
//         )}
//         keyExtractor={item => item.id.toString()}
//       />

//       <View style={styles.inputContainer}>
//         <TextInput
//           style={styles.input}
//           value={inputText}
//           onChangeText={setInputText}
//           placeholder="Ask me anything..."
//           multiline
//           placeholderTextColor="#9CA3AF"
//         />
//         <TouchableOpacity style={[styles.sendButton, !inputText.trim() && styles.sendDisabled]} onPress={sendMessage} disabled={!inputText.trim()}>
//           <Text style={styles.sendButtonText}>➤</Text>
//         </TouchableOpacity>
//       </View>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F3F4F6' },
//   header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, backgroundColor: '#6366F1', borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
//   headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
//   headerSub: { color: '#E0E7FF', fontSize: 12 },
//   headerButtons: { flexDirection: 'row', gap: 8 },
//   navButton: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
//   navButtonText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
//   messageList: { flex: 1, padding: 10 },
//   messageRow: { marginVertical: 4 },
//   userRow: { alignSelf: 'flex-end' },
//   botRow: { alignSelf: 'flex-start' },
//   messageBubble: { maxWidth: '80%', padding: 12, borderRadius: 18, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 },
//   userBubble: { backgroundColor: '#6366F1', borderBottomRightRadius: 4 },
//   botBubble: { backgroundColor: '#fff', borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#E5E7EB' },
//   userText: { color: '#fff', fontSize: 14, lineHeight: 20 },
//   botText: { color: '#1F2937', fontSize: 14, lineHeight: 20 },
//   timeText: { fontSize: 10, color: '#9CA3AF', marginTop: 4, alignSelf: 'flex-end' },
//   inputContainer: { flexDirection: 'row', padding: 12, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E5E7EB', alignItems: 'center' },
//   input: { flex: 1, borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 24, paddingHorizontal: 16, paddingVertical: 10, maxHeight: 100, fontSize: 14, backgroundColor: '#F9FAFB' },
//   sendButton: { marginLeft: 10, width: 44, height: 44, borderRadius: 22, backgroundColor: '#6366F1', justifyContent: 'center', alignItems: 'center' },
//   sendDisabled: { backgroundColor: '#D1D5DB' },
//   sendButtonText: { color: '#fff', fontSize: 18 }
// });

import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_URL = Platform.OS === 'android' 
  ? 'https://jobapi-production-9bcc.up.railway.app/api' 
  : 'https://jobapi-production-9bcc.up.railway.app/api';

export default function ChatScreen({ navigation, setToken }) {
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      text: `👋 Welcome! I am your AI Job Assistant.

I can help you:
• Upload company Excel file
• Analyze your resume
• Generate personalized emails
• Send bulk applications

Type "start" to begin!`, 
      sender: 'bot', 
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [userName, setUserName] = useState('');
  const flatListRef = useRef(null);

  useEffect(() => {
    loadUser();
    setupAxios();
  }, []);

  const loadUser = async () => {
    try {
      const name = await AsyncStorage.getItem('userName');
      setUserName(name || 'User');
    } catch (e) {
      console.log('Load user error:', e);
    }
  };

  const setupAxios = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } catch (e) {
      console.log('Axios setup error:', e);
    }
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;
    const userMsg = { 
      id: Date.now(), 
      text: inputText, 
      sender: 'user', 
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
    };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    try {
      const response = await axios.post(`${API_URL}/chat/message`, { message: inputText });
      const botMsg = { 
        id: Date.now() + 1, 
        text: response.data.reply, 
        sender: 'bot', 
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      const botMsg = { 
        id: Date.now() + 1, 
        text: '❌ Server error. Please check connection.', 
        sender: 'bot', 
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
      };
      setMessages(prev => [...prev, botMsg]);
    }
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const logout = async () => {
    try {
      await AsyncStorage.clear();
      axios.defaults.headers.common['Authorization'] = '';
      setToken(null);
    } catch (e) {
      console.log('Logout error:', e);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : null}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>AI Job Assistant</Text>
          <Text style={styles.headerSub}>Hi, {userName} 👋</Text>
        </View>
        <View style={styles.headerButtons}>
          <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('Upload')}>
            <Text style={styles.navButtonText}>📤 Upload</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('Status')}>
            <Text style={styles.navButtonText}>📊 Status</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.navButton, {backgroundColor: '#EF4444'}]} onPress={logout}>
            <Text style={styles.navButtonText}>🚪</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        style={styles.messageList}
        renderItem={({ item }) => (
          <View style={[styles.messageRow, item.sender === 'user' ? styles.userRow : styles.botRow]}>
            <View style={[styles.messageBubble, item.sender === 'user' ? styles.userBubble : styles.botBubble]}>
              <Text style={item.sender === 'user' ? styles.userText : styles.botText}>{item.text}</Text>
              <Text style={styles.timeText}>{item.time}</Text>
            </View>
          </View>
        )}
        keyExtractor={item => item.id.toString()}
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Ask me anything..."
          multiline
          placeholderTextColor="#9CA3AF"
        />
        <TouchableOpacity style={[styles.sendButton, !inputText.trim() && styles.sendDisabled]} onPress={sendMessage} disabled={!inputText.trim()}>
          <Text style={styles.sendButtonText}>➤</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, backgroundColor: '#6366F1', borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  headerSub: { color: '#E0E7FF', fontSize: 12 },
  headerButtons: { flexDirection: 'row', gap: 8 },
  navButton: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  navButtonText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  messageList: { flex: 1, padding: 10 },
  messageRow: { marginVertical: 4 },
  userRow: { alignSelf: 'flex-end' },
  botRow: { alignSelf: 'flex-start' },
  messageBubble: { maxWidth: '80%', padding: 12, borderRadius: 18, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 },
  userBubble: { backgroundColor: '#6366F1', borderBottomRightRadius: 4 },
  botBubble: { backgroundColor: '#fff', borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#E5E7EB' },
  userText: { color: '#fff', fontSize: 14, lineHeight: 20 },
  botText: { color: '#1F2937', fontSize: 14, lineHeight: 20 },
  timeText: { fontSize: 10, color: '#9CA3AF', marginTop: 4, alignSelf: 'flex-end' },
  inputContainer: { flexDirection: 'row', padding: 12, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E5E7EB', alignItems: 'center' },
  input: { flex: 1, borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 24, paddingHorizontal: 16, paddingVertical: 10, maxHeight: 100, fontSize: 14, backgroundColor: '#F9FAFB' },
  sendButton: { marginLeft: 10, width: 44, height: 44, borderRadius: 22, backgroundColor: '#6366F1', justifyContent: 'center', alignItems: 'center' },
  sendDisabled: { backgroundColor: '#D1D5DB' },
  sendButtonText: { color: '#fff', fontSize: 18 }
});