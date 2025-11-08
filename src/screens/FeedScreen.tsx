import React, { useState, useEffect } from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { supabase } from '../../supabase';
import PostCard from '../components/PostCard';
import Header from '../components/Header';
import { useAuth } from '../contexts/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const FeedScreen: React.FC = () => {
  const [posts, setPosts] = useState<any[]>([]); // Use Post interface if typed
  const { user } = useAuth();
  const navigation = useNavigation();

  useEffect(() => {
    if (!user) return;
    const fetchPosts = async () => {
      const { data } = await supabase
        .from('posts')
        .select('*, profiles(name)')
        .order('created_at', { ascending: false });
      setPosts(data || []);
    };
    fetchPosts();

    const channel = supabase
      .channel('posts')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'posts' }, () => fetchPosts())
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [user]);

  if (!user) return <Text className="text-center p-4">Please log in</Text>;

  return (
    <View className="flex-1 bg-gray-100">
      <Header />
      <FlatList data={posts} keyExtractor={(item) => item.id} renderItem={({ item }) => <PostCard post={{ ...item, authorName: item.profiles?.name, imageUrl: item.image_url, timestamp: new Date(item.created_at) }} />} className="p-2" />
      <TouchableOpacity onPress={() => navigation.navigate('NewPost' as never)} className="absolute bottom-4 right-4 bg-blue-500 p-4 rounded-full">
        <Ionicons name="add" size={30} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default FeedScreen;