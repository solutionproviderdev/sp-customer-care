import React from 'react';
import { View, Text, TouchableOpacity, useColorScheme } from 'react-native';
import { router } from 'expo-router';
import tw from 'twrnc';
import AntDesign from '@expo/vector-icons/AntDesign';
interface HeaderWithBackProps {
	title: string;
	subtitle: string;
}

export function HeaderWithBack({ title, subtitle }: HeaderWithBackProps) {
	const scheme = useColorScheme(); // 2️⃣ "light" | "dark"
	tw.setColorScheme(scheme); // 3️⃣ tell twrnc which one to use
	/* -------------------------------------------------- */
	return (
		<View style={tw`px- pb-2`}>
			<View style={tw`flex-row items-center `}>
				<TouchableOpacity onPress={router.back} style={tw`mr-2 p-`}>
					<AntDesign
						name="arrowleft"
						size={24}
						style={tw`text-black dark:text-white`}
					/>
				</TouchableOpacity>
				<Text style={tw`text-2xl font-bold text-black dark:text-white`}>
					{title}
				</Text>
			</View>
			{subtitle && (
				<Text style={tw`text-sm text-gray-600 dark:text-gray-300 `}>
					{subtitle}
				</Text>
			)}
		</View>
	);
}
