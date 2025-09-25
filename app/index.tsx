// app/modal.tsx
import React from 'react';
import {
	View,
	Text,
	TouchableOpacity,
	ScrollView,
	StatusBar,
} from 'react-native';
import { router } from 'expo-router';
import tw from 'twrnc';
import { SafeAreaView } from 'react-native-safe-area-context';
import useNavBar from '@/hooks/useNavBar';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import BigButton from '@/components/ui/BigButton';

export default function Index() {
	const open = (route: string) => router.push(`/${route}`);

	/* ---------- slim card: icon + title only ---------- */
	const Card = ({
		title,
		route,
		icon,
	}: {
		title: string;
		route: string;
		icon: string;
	}) => (
		<TouchableOpacity
			activeOpacity={0.85}
			onPress={() => open(route)}
			style={tw`flex-1 bg-white rounded-2xl p-5 mx-1 shadow-md border border-gray-100 items-center justify-center`}
		>
			<MaterialIcons name={icon as any} size={32} color="#046288" />
			<Text style={tw`text-gray-800 font-semibold text-sm text-center mt-3`}>
				{title}
			</Text>
		</TouchableOpacity>
	);

	/* ---------- nav-bar ---------- */
	// useNavBar('dark');

	return (
		<>
			<StatusBar barStyle="light-content" backgroundColor="#046288" />
			<SafeAreaView style={tw`flex-1 bg-[#046288]`}>
				{/* ---------- HEADER ---------- */}
				<View style={tw`px-4 pt-4 pb-6 bg-[#046288]`}>
					<View style={tw`flex-row items-center justify-between`}>
						<View>
							<Text style={tw`text-white text-3xl font-bold`}>
								Solution Provider
							</Text>
							<Text style={tw`text-cyan-100 text-sm`}>
								Your Expert Interior Partner
							</Text>
						</View>
						<MaterialIcons name="home-work" size={40} color="#fff" />
					</View>
				</View>

				{/* ---------- CARDS ---------- */}
				<ScrollView
					contentContainerStyle={tw`px-3 pt-2 pb-4`}
					showsVerticalScrollIndicator={false}
				>
					<View style={tw`flex-row mb-4`}>
						<Card title="My Project" route="my-project" icon="folder" />
						<Card
							title="Project Photos"
							route="project-photos"
							icon="photo-library"
						/>
					</View>

					<View style={tw`flex-row mb-4`}>
						<Card
							title="Approved Documents"
							route="approved-docs"
							icon="check-circle"
						/>
						<Card
							title="Billing Payment"
							route="billing-payment"
							icon="receipt"
						/>
					</View>

					<View style={tw`flex-row mb-4`}>
						<Card title="Work Project" route="work-project" icon="work" />
						<Card
							title="Before After"
							route="before-after"
							icon="compare-arrows"
						/>
					</View>

					<View style={tw`flex-row mb-4`}>
						<Card
							title="Assign Contacts"
							route="assign-contacts"
							icon="contacts"
						/>
						<Card
							title="Support Need Help"
							route="support-help"
							icon="support-agent"
						/>
					</View>
				</ScrollView>

				{/* ---------- CONTRAST CTA ---------- */}
				<View style={tw`px-4`}>

				<BigButton
					title="Create New Project"
					onPress={() => open('your-review')}
					/>
					</View>
			</SafeAreaView>
		</>
	);
}
