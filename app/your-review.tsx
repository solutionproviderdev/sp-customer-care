import { HeaderWithBack } from '@/components/HeaderWithBack';
import React, { useState } from 'react';
import {
	View,
	Text,
	TouchableOpacity,
	TextInput,
	ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import tw from 'twrnc';

export default function YourReview() {
	const [rating, setRating] = useState(0);
	const [feedback, setFeedback] = useState('');

	// Star component
	const Star = ({
		filled,
		onPress,
	}: {
		filled: boolean;
		onPress: () => void;
	}) => (
		<TouchableOpacity onPress={onPress}>
			<Text style={tw`text-4xl`}>{filled ? '★' : '☆'}</Text>
		</TouchableOpacity>
	);

	return (
		<SafeAreaView style={tw`flex-1 px-4 bg-white`}>
			<HeaderWithBack
				title="Your Review"
				subtitle="Help us improve our service"
			/>
			<ScrollView style={tw`flex-1 `}>
				<View style={tw`items-center py-8`}>
					<Text style={tw`text-lg text-gray-800 mb-4`}>
						Rate your experience
					</Text>
					<View style={tw`flex-row justify-center mb-8`}>
						{[1, 2, 3, 4, 5].map(star => (
							<Star
								key={star}
								filled={star <= rating}
								onPress={() => setRating(star)}
							/>
						))}
					</View>

					<View style={tw`w-full mb-6`}>
						<Text style={tw`text-gray-800 font-medium mb-2`}>
							{rating === 0
								? 'Select rating to continue'
								: rating === 5
								? 'Excellent! What did you love?'
								: rating === 4
								? 'Great! What could be better?'
								: rating === 3
								? 'Good! How can we improve?'
								: 'What went wrong?'}
						</Text>
						<TextInput
							multiline
							numberOfLines={4}
							value={feedback}
							onChangeText={setFeedback}
							placeholder="Share your experience with us..."
							style={tw`w-full bg-gray-50 rounded-xl p-4 text-gray-800 border border-gray-200`}
						/>
					</View>

					<View style={tw`w-full bg-gray-50 rounded-xl p-4 mb-6`}>
						<Text style={tw`text-gray-800 font-medium mb-2`}>
							What you're rating:
						</Text>
						<View style={tw`flex-row items-center mb-2`}>
							<View style={tw`w-2 h-2 rounded-full bg-rose-600 mr-2`} />
							<Text style={tw`text-gray-600`}>Overall service quality</Text>
						</View>
						<View style={tw`flex-row items-center mb-2`}>
							<View style={tw`w-2 h-2 rounded-full bg-rose-600 mr-2`} />
							<Text style={tw`text-gray-600`}>Communication</Text>
						</View>
						<View style={tw`flex-row items-center`}>
							<View style={tw`w-2 h-2 rounded-full bg-rose-600 mr-2`} />
							<Text style={tw`text-gray-600`}>Value for money</Text>
						</View>
					</View>

					<Text style={tw`text-gray-500 text-sm text-center mb-4`}>
						Your review will be used to improve our services and may be shared
						on Google Reviews
					</Text>
				</View>
			</ScrollView>

			<View style={tw`p-4 border-t border-gray-200`}>
				<TouchableOpacity
					style={tw`${
						rating === 0 ? 'bg-gray-300' : 'bg-rose-600'
					} p-3 rounded-xl`}
					disabled={rating === 0}
				>
					<Text style={tw`text-white text-center font-bold`}>
						Submit Review
					</Text>
				</TouchableOpacity>
			</View>
		</SafeAreaView>
	);
}
