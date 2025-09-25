import { HeaderWithBack } from '@/components/HeaderWithBack';
import BigButton from '@/components/ui/BigButton';
import React from 'react';
import {
	View,
	Text,
	ScrollView,
	TouchableOpacity,
	TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import tw from 'twrnc';

export default function SupportHelp() {
	const [message, setMessage] = React.useState('');

	const faqItems = [
		{
			question: 'How do I track my project progress?',
			answer: 'You can view your project status in the Work Project section.',
		},
		{
			question: 'How do I make a payment?',
			answer:
				'Visit the Billing & Payment section to view and pay your invoices.',
		},
		{
			question: 'How can I update my contact information?',
			answer: 'Go to your profile settings to update your contact details.',
		},
	];

	return (
		<SafeAreaView style={tw`flex-1 px-4 `}>
			<HeaderWithBack
				title="Support & Help"
				subtitle="Get assistance with your queries"
			/>
			<ScrollView style={tw`flex-1 `}>
				<View style={tw`my-4`}>
					<Text style={tw`text-lg font-semibold text-white mb-2`}>FAQ</Text>
					{faqItems.map((item, index) => (
						<View key={index} style={tw`mb-4 bg-gray-50 p-4 rounded-xl`}>
							<Text style={tw`text-gray-800 font-semibold`}>
								{item.question}
							</Text>
							<Text style={tw`text-gray-600 mt-1`}>{item.answer}</Text>
						</View>
					))}
				</View>

				<View style={tw`mb-4`}>
					<Text style={tw`text-lg font-semibold text-white mb-2`}>
						Send us a message
					</Text>
					<TextInput
						value={message}
						onChangeText={setMessage}
						placeholder="Type your message here..."
						multiline
						numberOfLines={4}
						style={tw`bg-gray-50 p-3 rounded-xl text-gray-800 border border-gray-200`}
					/>
				</View>
			</ScrollView>

			<BigButton
				title="Send Message"
				onPress={() => console.log('Message sent:', message)}
			/>
		</SafeAreaView>
	);
}
