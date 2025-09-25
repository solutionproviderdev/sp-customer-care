
// app/before-after.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Image,
  Alert,
} from 'react-native';
import { HeaderWithBack } from '@/components/HeaderWithBack';
import tw from 'twrnc';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import * as ImagePicker from 'expo-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';

type Pair = { id: string; before: string | null; after: string | null };

export default function BeforeAfter() {
  const scheme = useColorScheme();
  tw.setColorScheme(scheme);

  const [pairs, setPairs] = useState<Pair[]>([
    { id: '1', before: null, after: null },
  ]);

  // --- helpers ---
  const hasEmpty = () => pairs.some(p => !p.before || !p.after);

  const addPair = () => {
    if (hasEmpty()) {
      Alert.alert('Oops', 'Please fill the current empty card first.');
      return;
    }
    setPairs(p => [
      ...p,
      { id: Date.now().toString(), before: null, after: null },
    ]);
  };

  const pickImage = async (side: 'before' | 'after', pairId: string) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setPairs(prev =>
        prev.map(p =>
          p.id === pairId ? { ...p, [side]: result.assets[0].uri } : p
        )
      );
    }
  };

  return (
    <SafeAreaView style={tw`flex-1 px-4 `}>
      <HeaderWithBack title="Before & After" subtitle="Project transformations" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={tw`pt-4 pb-6`}>
        {pairs.map((p) => (
          <View key={p.id} style={tw`mb-6 bg-gray-200  rounded-xl p-2`}>
            {/* Title row */}
            <View style={tw`flex-row items-center ml-2 mb-2`}>
              <MaterialIcons name="photo-camera-front" size={20} color="#046288" style={tw`mr-2`} />
              <Text style={tw`text-base font-semibold text-gray-800 `}>Before & After</Text>
            </View>

            {/* Image pair */}
            <View style={tw`flex-row justify-between`}>
              {/* BEFORE */}
              <TouchableOpacity
                onPress={() => pickImage('before', p.id)}
                style={tw`w-[48%] h-40 bg-gray-200  rounded-2xl overflow-hidden border-2 border-dashed border-gray-300 dark:border-gray-600`}>
                {p.before ? (
                  <Image source={{ uri: p.before }} style={tw`w-full h-full`} resizeMode="cover" />
                ) : (
                  <View style={tw`flex-1 justify-center items-center`}>
                    <MaterialIcons name="add-photo-alternate" size={32} color="#046288" />
                    <Text style={tw`text-xs text-gray-500 dark:text-gray-400 mt-1`}>Before</Text>
                  </View>
                )}
              </TouchableOpacity>

              {/* AFTER */}
              <TouchableOpacity
                onPress={() => pickImage('after', p.id)}
                style={tw`w-[48%] h-40 bg-gray-200  rounded-2xl overflow-hidden border-2 border-dashed border-gray-300 dark:border-gray-600`}>
                {p.after ? (
                  <Image source={{ uri: p.after }} style={tw`w-full h-full`} resizeMode="cover" />
                ) : (
                  <View style={tw`flex-1 justify-center items-center`}>
                    <MaterialIcons name="add-photo-alternate" size={32} color="#046288" />
                    <Text style={tw`text-xs text-gray-500 dark:text-gray-400 mt-1`}>After</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Custom Add Button (not BigButton) */}
      <TouchableOpacity
        onPress={addPair}
        style={tw`bg-cyan-100 rounded-2xl shadow-md py-3 mb-2`}>
        <Text style={tw`text-cyan-700 text-center font-bold text-base`}>
          + Add Pair
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}