import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';
import { Ionicons } from '@expo/vector-icons';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigation = useNavigation();

  return (
    <View className="flex-row justify-between items-center p-4 bg-blue-500">
      <Text className="text-white font-bold text-xl">Framez</Text>
      {user ? (
        <View className="flex-row items-center">
          <TouchableOpacity onPress={() => navigation.navigate('Profile' as never)}>
            <Ionicons name="person" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity onPress={logout} className="ml-4">
            <Ionicons name="log-out" size={24} color="white" />
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
  );
};

export default Header;