
import { Link, Stack } from 'expo-router';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import tw from 'twrnc';

export default function NotFoundScreen() {
	return (
		<>
			<Stack.Screen
				options={{
					title: '',
					headerStyle: { backgroundColor: '#f5f5f5' },
					headerTintColor: '#000', // back-arrow & title = black
					headerTitleStyle: { color: '#000' }, // extra safety for title
					headerShown:true
				}}
			/>
			<SafeAreaView
				style={tw`flex-1 bg-stone-50 px-6 justify-center items-center`}
			>
				{/* Background Pattern */}
				<View style={tw`absolute inset-0 opacity-5`}>
					<View
						style={tw`w-full h-full bg-gradient-to-br from-amber-100 to-stone-200`}
					/>
				</View>

				{/* Main Content Container */}
				<View
					style={tw`bg-white rounded-3xl shadow-2xl p-8 mx-4 max-w-sm w-full border border-stone-100`}
				>
					{/* Icon/Visual Element */}
					<View style={tw`items-center mb-6`}>
						<View style={tw`w-20 h-20 rounded-2xl items-center justify-center`}>
							<Text style={tw`text-white text-3xl font-bold`}>🏠</Text>
						</View>
					</View>

					{/* Title */}
					<Text
						style={tw`text-2xl font-bold text-stone-800 text-center mb-3 leading-tight`}
					>
						Room Not Found
					</Text>

					{/* Subtitle */}
					<Text
						style={tw`text-base text-stone-600 text-center leading-relaxed`}
					>
						Looks like this space doesn't exist in our design portfolio. Let's
						get you back to our beautiful interiors.
					</Text>

					{/* Secondary Link */}
 						<View style={tw`mt-4 py-3`}>
							<Text
								style={tw`text-amber-700 font-medium text-center text-base underline`}
							>
								Need design consultation?
							</Text>
						</View>
 				</View>

				{/* Bottom Accent */}
				<View style={tw`absolute bottom-10 left-0 right-0 items-center`}>
					<View style={tw`flex-row items-center space-x-2 opacity-40`}>
						<View style={tw`w-2 h-2 bg-amber-600 rounded-full`} />
						<View style={tw`w-2 h-2 bg-stone-400 rounded-full`} />
						<View style={tw`w-2 h-2 bg-amber-600 rounded-full`} />
					</View>
				</View>
			</SafeAreaView>
		</>
	);
}
