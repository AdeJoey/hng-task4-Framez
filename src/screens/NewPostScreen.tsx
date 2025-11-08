import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Alert, ActivityIndicator, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { supabase } from '../../supabase';
import { useAuth } from '../contexts/AuthContext';
import { useNavigation } from '@react-navigation/native';

const NewPostScreen: React.FC = () => {
  const [text, setText] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const { user } = useAuth();
  const navigation = useNavigation();

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const handlePost = async () => {
    if (!text && !image) return Alert.alert('Error', 'Add text or image');
    setUploading(true);
    try {
      let imageUrl = '';
      if (image) {
        const { data, error } = await supabase.storage
          .from('posts')
          .upload(`public/${Date.now()}.jpg`, { uri: image }, { upsert: true });
        if (error) throw error;
        const { data: { publicUrl } } = supabase.storage.from('posts').getPublicUrl(data.path);
        imageUrl = publicUrl;
      }
      const { error: postError } = await supabase
        .from('posts')
        .insert({ text, image_url: imageUrl, author_id: user.id });
      if (postError) throw postError;
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', (error as any).message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <View className="flex-1 p-4 bg-gray-100">
      <TextInput className="border p-3 mb-4 rounded bg-white text-lg" placeholder="What's on your mind?" value={text} onChangeText={setText} multiline />
      <TouchableOpacity onPress={pickImage} className="mb-4 p-3 bg-gray-200 rounded">
        <Text>{image ? 'Image selected' : 'Pick an image'}</Text>
      </TouchableOpacity>
      {image && <Image source={{ uri: image }} className="w-full h-48 rounded mb-4" />}
      <TouchableOpacity onPress={handlePost} disabled={uploading} className="bg-blue-500 p-3 rounded">
        {uploading ? <ActivityIndicator color="white" /> : <Text className="text-white font-bold">Post</Text>}
      </TouchableOpacity>
    </View>
  );
};

export default NewPostScreen;