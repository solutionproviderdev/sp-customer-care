
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import tw from 'twrnc';

type Props = {
	title?: string;
	onPress?: () => void;
};

const BigButton = ({ title = 'Big Button', onPress }: Props) => (
	<View style={tw` py-2 bg-[#046288]`}>
		<TouchableOpacity
			onPress={onPress}
			style={tw`bg-cyan-100 rounded-2xl p-3 shadow-md`}
		>
			<Text style={tw`text-[#046288] text-center font-bold text-lg`}>
				{title}
			</Text>
		</TouchableOpacity>
	</View>
);

export default BigButton;