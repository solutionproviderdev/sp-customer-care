// app/approved-docs.tsx
import React from 'react';
import {
	View,
	Text,
	ScrollView,
	TouchableOpacity,
 	useColorScheme,
} from 'react-native';
import { HeaderWithBack } from '@/components/HeaderWithBack';
import tw from 'twrnc';
import { WebView } from 'react-native-webview';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import BigButton from '@/components/ui/BigButton';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ApprovedDocs() {
	const scheme = useColorScheme();
	tw.setColorScheme(scheme);

	const documents = [
		{
			id: 1,
			name: 'Contract Agreement',
			date: '2025-09-01',
			uri: 'https://drive.google.com/file/d/1OPWTOoWQ_NSpk8cb_3P9FyGx1bRDTWr9/view?usp=sharing', // ← /view  (not /edit)
		},
		{
			id: 2,
			name: 'Design Approval',
			date: '2025-08-28',
			uri: 'https://drive.google.com/file/d/1OPWTOoWQ_NSpk8cb_3P9FyGx1bRDTWr9/view?usp=sharing',
		},
	];

	return (
		<SafeAreaView style={tw`flex-1 px-4 `}>
			<HeaderWithBack
				title="Approved Documents"
				subtitle="View your signed and approved documents"
			/>

			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={tw`pt-4 pb-6`}
			>
				{documents.map(d => (
					<View key={d.id} style={tw` bg-gray-100 mb-4`}>
						{/* PDF PREVIEW (rounded top) */}
						<TouchableOpacity activeOpacity={0.9} onPress={() => {}}>
							<WebView
								source={{ uri: d.uri }}
								style={tw`w-full h-62 rounded-tl-2xl rounded-tr-2xl`}
								scrollEnabled={false}
								bounces={false}
							/>
						</TouchableOpacity>

						{/* Title + date below */}
						<View style={tw` items-center `}>
							<Text
								style={tw`text-base font-semibold text-gray-800 text-center`}
							>
								{d.name}
							</Text>
							<View style={tw`flex-row items-center pb-2`}>
								<MaterialIcons
									name="event"
									size={14}
									color="#046288"
									style={tw`mr-1`}
								/>
								<Text style={tw`text-xs text-gray-500 `}>{d.date}</Text>
							</View>
						</View>
					</View>
				))}
			</ScrollView>
		</SafeAreaView>
	);
}
