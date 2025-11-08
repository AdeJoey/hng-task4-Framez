import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';

interface Post {
  id: string;
  text?: string;
  image_url?: string;
  author_id: string;
  created_at: string;
  authorName: string;
}

const PostCard: React.FC<{ post: Post }> = ({ post }) => {
  const { user } = useAuth();
  const navigation = useNavigation();

  const handleDelete = async () => {
    if (user?.id === post.author_id) {
      await supabase.from('posts').delete().eq('id', post.id);
    }
  };

  const formatTime = (date: string): string => {
    const diff = new Date() - new Date(date);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    return hours < 1 ? 'Just now' : `${hours}h ago`;
  };

  return (
    <View className="bg-white p-4 mb-4 rounded-lg shadow-md">
      <View className="flex-row justify-between items-center mb-2">
        <Text className="font-bold text-lg text-gray-800">{post.authorName}</Text>
        <Text className="text-gray-500 text-sm">{formatTime(post.created_at)}</Text>
      </View>
      {post.text ? <Text className="text-gray-700 mb-2">{post.text}</Text> : null}
      {post.image_url ? <Image source={{ uri: post.image_url }} className="w-full h-64 rounded" /> : null}
      {user?.id === post.author_id && (
        <TouchableOpacity onPress={handleDelete} className="mt-2 p-2 bg-red-100 rounded">
          <Text className="text-red-600">Delete</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default PostCard;