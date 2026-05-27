// import React, { useState, useEffect } from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import LoginScreen from './screens/LoginScreen';
// import RegisterScreen from './screens/RegisterScreen';
// import ChatScreen from './screens/ChatScreen';
// import UploadScreen from './screens/UploadScreen';
// import StatusScreen from './screens/StatusScreen';
// import ProfileScreen from './screens/ProfileScreen';

// const Stack = createStackNavigator();

// export default function App() {
//   const [token, setToken] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     checkToken();
//   }, []);

//   const checkToken = async () => {
//     const storedToken = await AsyncStorage.getItem('token');
//     setToken(storedToken);
//     setLoading(false);
//   };

//   if (loading) return null;

//   return (
//     <NavigationContainer>
//       <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#6366F1' }, headerTintColor: '#fff' }}>
//         {!token ? (
//           <>
//             <Stack.Screen name="Login" options={{ headerShown: false }}>
//               {props => <LoginScreen {...props} setToken={setToken} />}
//             </Stack.Screen>
//             <Stack.Screen name="Register" options={{ headerShown: false }}>
//               {props => <RegisterScreen {...props} setToken={setToken} />}
//             </Stack.Screen>
//           </>
//         ) : (
//           <>
//             <Stack.Screen name="Chat" component={ChatScreen} options={{ title: 'AI Job Assistant' }} />
//             <Stack.Screen name="Upload" component={UploadScreen} options={{ title: 'Upload & Send' }} />
//             <Stack.Screen name="Status" component={StatusScreen} options={{ title: 'Email Status' }} />
//             <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'My Profile' }} />
            
//           </>
//         )}
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }


import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import ChatScreen from './screens/ChatScreen';
import UploadScreen from './screens/UploadScreen';
import StatusScreen from './screens/StatusScreen';
import ProfileScreen from './screens/ProfileScreen';

const Stack = createStackNavigator();

export default function App() {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkToken();
  }, []);

  const checkToken = async () => {
    try {
      const storedToken = await AsyncStorage.getItem('token');
      setToken(storedToken);
    } catch (e) {
      console.log('Token check error:', e);
    }
    setLoading(false);
  };

  if (loading) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#6366F1' }, headerTintColor: '#fff' }}>
        {!token ? (
          <>
            <Stack.Screen name="Login" options={{ headerShown: false }}>
              {props => <LoginScreen {...props} setToken={setToken} />}
            </Stack.Screen>
            <Stack.Screen name="Register" options={{ headerShown: false }}>
              {props => <RegisterScreen {...props} setToken={setToken} />}
            </Stack.Screen>
          </>
        ) : (
          <>
            <Stack.Screen name="Chat" options={{ title: 'AI Job Assistant' }}>
              {props => <ChatScreen {...props} setToken={setToken} />}
            </Stack.Screen>
            <Stack.Screen name="Upload" options={{ title: 'Upload & Send' }}>
              {props => <UploadScreen {...props} setToken={setToken} />}
            </Stack.Screen>
            <Stack.Screen name="Status" options={{ title: 'Email Status' }}>
              {props => <StatusScreen {...props} setToken={setToken} />}
            </Stack.Screen>
            <Stack.Screen name="Profile" options={{ title: 'My Profile' }}>
              {props => <ProfileScreen {...props} setToken={setToken} />}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}