
// app/project-photos.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity, 
  useColorScheme,
} from 'react-native';
import { HeaderWithBack } from '@/components/HeaderWithBack';
import tw from 'twrnc';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import BigButton from '@/components/ui/BigButton';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProjectPhotos() {
//   const scheme = useColorScheme();
//   tw.setColorScheme(scheme);

  const photos = [
    { id: 1, uri: 'https://cdn.pixabay.com/photo/2025/08/17/07/43/tractor-9779346_1280.jpg', title: 'Living Room', date: '2025-09-01' },
    { id: 2, uri: 'https://cdn.pixabay.com/photo/2017/07/09/03/19/home-2486092_1280.jpg', title: 'Kitchen', date: '2025-09-02' },
    { id: 3, uri: 'https://cdn.pixabay.com/photo/2016/01/31/14/32/architecture-1171462_1280.jpg', title: 'Master Bedroom', date: '2025-09-03' },
    { id: 4, uri: 'https://cdn.pixabay.com/photo/2017/07/30/23/59/garlic-2556022_960_720.jpg', title: 'Bathroom', date: '2025-09-04' },
    { id: 5, uri: 'https://cdn.pixabay.com/photo/2025/08/17/07/43/tractor-9779346_1280.jpg', title: 'Office Space', date: '2025-09-05' },
    { id: 6, uri: 'https://cdn.pixabay.com/photo/2016/01/31/14/32/architecture-1171462_1280.jpg', title: 'Garden', date: '2025-09-06' },
  ];

  return (
		<SafeAreaView style={tw`flex-1 px-4 `}>
			<HeaderWithBack
				title="Project Photos"
				subtitle="View and manage your project photos"
			/>

			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={tw`pt- pb-`}
			>
				{photos.map(p => (
					<View
						key={p.id}
						style={tw` rounded-2xl mb-3 bg-cyan-100 `}
					>
						{/* FULL-WIDTH IMAGE */}

						<TouchableOpacity activeOpacity={0.9}>
							<Image
								source={{ uri: p.uri }}
								style={tw`w-full h-64 rounded-tl-2xl rounded-tr-2xl`}
								resizeMode="stretch"
							/>
						</TouchableOpacity>

						{/* TITLE + DATE BELOW */}

						<View style={tw`pb-2 px-2`}>
							<Text
								style={tw`text-xl font-semibold text-gray-800 `}
							>
								{p.title}
							</Text>
							<View style={tw`flex-row items-center mt-`}>
								<MaterialIcons
									name="event"
									size={14}
									color="#046288"
									style={tw`mr-1`}
								/>
								<Text style={tw`text- text-gray-500 `}>
									{p.date}
								</Text>
							</View>
						</View>
					</View>
				))}
			</ScrollView>

			<BigButton
				title="Add New Photo"
				onPress={() => console.log('Add New Photo')}
			/>
		</SafeAreaView>
	);
}