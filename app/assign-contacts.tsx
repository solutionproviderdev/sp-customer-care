// app/assign-contacts.tsx
import React, { useEffect, useState } from 'react';
import {
	View,
	Text,
	ScrollView,
	TouchableOpacity,
	useColorScheme,
	Linking,
} from 'react-native';
import { HeaderWithBack } from '@/components/HeaderWithBack';
import tw from 'twrnc';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SafeAreaView } from 'react-native-safe-area-context';

type Contact = {
	id: string;
	name: string;
	role: 'Sales Executive' | 'CRE' | 'Project Manager' | 'Management';
	phone: string;
};

export default function AssignContacts() {
	const scheme = useColorScheme();
	tw.setColorScheme(scheme);

	const [contacts, setContacts] = useState<Contact[]>([]);

	useEffect(() => {
		// fallback demo data
		setContacts([
			{
				id: '1',
				name: 'Alex Turner',
				role: 'Sales Executive',
				phone: '+1 234 567 8900',
			},
			{ id: '2', name: 'Sarah Lee', role: 'CRE', phone: '+1 234 567 8901' },
			{
				id: '3',
				name: 'Mike Johnson',
				role: 'Project Manager',
				phone: '+1 234 567 8902',
			},
			{
				id: '4',
				name: 'Solution Provider HQ',
				role: 'Management',
				phone: '+1 234 567 8903',
			},
		]);
	}, []);

	const call = (phone: string) => Linking.openURL(`tel:${phone}`);

	const roleColor = (role: string) => {
		switch (role) {
			case 'Sales Executive':
				return { text: 'text-cyan-600' };
			case 'CRE':
				return { text: 'text-amber-600' };
			case 'Project Manager':
				return { text: 'text-green-600' };
			default:
				return { text: 'text-gray-600' };
		}
	};

	return (
		<SafeAreaView style={tw`flex-1 px-4 `}>
			<HeaderWithBack
				title="Assign Contacts"
				subtitle="Company team & vendor contacts"
			/>

			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={tw`pt-4 pb-6`}
			>
				{contacts.map(c => (
					<View
						key={c.id}
						style={tw`flex-1 flex-row gap-2 justify-between bg-white rounded-2xl p-4 mb-3 border-b border-gray-200 dark:border-gray-700`}
					>
						<View style={tw` flex-1 `}>
							{/* ICON + ROLE */}
							<View style={tw`flex-row items-center `}>
								<MaterialIcons
									name="person"
									size={24}
									color="#046288"
									style={tw`mr-3`}
								/>
								<Text style={tw`text-sm font-medium`}>{c.role}</Text>
							</View>

							{/* NAME + PHONE */}
							<Text style={tw`text-lg font-semibold text-gray-800 `}>
								{c.name}
							</Text>
							<Text style={tw`text-sm text-gray-500 dark:text-gray-400 mt-1`}>
								{c.phone}
							</Text>
						</View>

						{/* CALL HINT */}
						<TouchableOpacity
							onPress={() => call(c.phone)}
							style={tw` flex items-center justify-center p-2 rounded-lg bg-cyan-200`}
						>
							<MaterialIcons
								name="phone"
								size={24}
								color="#046288"
								style={tw`mr-1`}
							/>
							<Text style={tw`text-xs text-cyan-800 font-bold`}>
								Tap to call
							</Text>
						</TouchableOpacity>
					</View>
				))}
			</ScrollView>
		</SafeAreaView>
	);
}
