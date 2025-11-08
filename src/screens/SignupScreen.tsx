import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { useNavigation } from '@react-navigation/native';

const SignupScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const { signup } = useAuth();
  const navigation = useNavigation();

  const handleSignup = async () => {
    if (!name || !email || !password) return Alert.alert('Error', 'Fill all fields');
    try {
      await signup(email, password, name);
    } catch (error) {
      Alert.alert('Error', (error as any).message);
    }
  };

  return (
    <View className="flex-1 justify-center p-4 bg-gray-100">
      <Text className="text-2xl font-bold text-center mb-6 text-gray-800">Sign Up for Framez</Text>
      <TextInput className="border p-3 mb-4 rounded bg-white" placeholder="Name" value={name} onChangeText={setName} />
      <TextInput className="border p-3 mb-4 rounded bg-white" placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput className="border p-3 mb-4 rounded bg-white" placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <TouchableOpacity onPress={handleSignup} className="bg-blue-500 p-3 rounded mb-4">
        <Text className="text-white text-center font-bold">Sign Up</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Login' as never)}>
        <Text className="text-center text-blue-500">Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignupScreen;'
'