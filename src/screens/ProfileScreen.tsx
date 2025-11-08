import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image } from 'react-native';
import { supabase } from '../../supabase';
import { useAuth } from '../contexts/AuthContext';
import PostCard from '../components/PostCard';
import Header from '../components/Header';

const ProfileScreen: React.FC = () => {
  const [posts, setPosts] = useState<any[]>([]); // Use Post interface
  const [profile, setProfile] = useState<any | null>(null); // Use profile interface
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    const fetchProfile = async () => {
      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      setProfile(data);
    };
    fetchProfile();

    const fetchPosts = async () => {
      const { data } = await supabase
        .from('posts')
        .select('*')
        .eq('author_id', user.id)
        .order('created_at', { ascending: false });
      setPosts(data || []);
    };
    fetchPosts();

    const channel = supabase
      .channel('user-posts')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'posts', filter: `author_id=eq.${user.id}` }, () => fetchPosts())
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [user]);

  if (!profile) return <Text className="text-center p-4">Loading...</Text>;

  return (
    <View className="flex-1 bg-gray-100">
      <Header />
      <View className="p-4 bg-white rounded-lg m-4">
        <Text className="text-2xl font-bold mb-2">{profile.name}</Text>
        <Text className="text-gray-600 mb-2">{profile.email}</Text>
        {profile.avatar ? <Image source={{ uri: profile.avatar }} className="w-20 h-20 rounded-full" /> : null}
      </View>
      <Text className="p-4 font-bold text-lg">Your Posts</Text>
      <FlatList data={posts} keyExtractor={(item) => item.id} renderItem={({ item }) => <PostCard post={{ ...item, authorName: profile.name, imageUrl: item.image_url, timestamp: new Date(item.created_at) }} />} className="p-2" />
    </View>
  );
};

export default ProfileScreen;