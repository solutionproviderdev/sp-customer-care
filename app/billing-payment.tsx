// app/billing-payment.tsx
import React from 'react';
import {
	View,
	Text,
	ScrollView,
	useColorScheme,
} from 'react-native';
import { HeaderWithBack } from '@/components/HeaderWithBack';
import tw from 'twrnc';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BillingPayment() {
	const scheme = useColorScheme();
	tw.setColorScheme(scheme);

	/* ---------- running totals ---------- */
	const totalProject = 8500; // project value (from manager)
	const paidSoFar = 5700; // sum of chunks
	const remaining = totalProject - paidSoFar;

	/* ---------- payment chunks (newest first) ---------- */
	const chunks = [
		{ id: 1, amount: 2500, date: '2025-09-01', note: 'Initial deposit' },
		{ id: 2, amount: 2200, date: '2025-08-15', note: 'After design approval' },
		{ id: 3, amount: 1000, date: '2025-07-30', note: 'Milestone 1' },
	];

 
	return (
		<SafeAreaView style={tw`flex-1 px-4 `}>
			<HeaderWithBack
				title="Billing & Payments"
				subtitle="Payment history for this project"
			/>

			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={tw`pt-4 pb-6`}
			>
				{/* ---------- RUNNING TOTAL CARD ---------- */}
				<View
					style={tw`bg-white rounded-2xl p-5 mb-6 shadow-sm `}
				>
					<View style={tw`flex-row items-center justify-between`}>
						<View>
							<Text style={tw`text-sm text-gray-500 dark:text-gray-400`}>
								Total Project
							</Text>
							<Text
								style={tw`text-2xl font-bold text-gray-800 dark:text-white`}
							>
								${totalProject}
							</Text>
						</View>
						<View style={tw`items-end`}>
							<Text style={tw`text-sm text-gray-500 dark:text-gray-400`}>
								Remaining
							</Text>
							<Text style={tw`text-2xl font-bold text-amber-600`}>
								${remaining}
							</Text>
						</View>
					</View>
					<View style={tw`h-px bg-gray-200 dark:bg-gray-700 my-3`} />
					<View style={tw`flex-row items-center justify-between`}>
						<Text style={tw`text-sm text-gray-500 dark:text-gray-400`}>
							Paid so far
						</Text>
						<Text style={tw`text-lg font-semibold text-cyan-600`}>
							${paidSoFar}
						</Text>
					</View>
				</View>

				{/* ---------- PAYMENT CHUNKS ---------- */}
				<Text
					style={tw`text-base font-semibold text-gray-800 dark:text-white mb-3`}
				>
					Payment History
				</Text>
				{chunks.map(c => (
					<View
						key={c.id}
						style={tw`bg-white rounded-2xl p-4 mb-3 shadow  dark:border-gray-700`}
					>
						<View style={tw`flex-row justify-between items-center`}>
							<Text style={tw`text-lg font-bold text-gray-800 `}>
								${c.amount}
							</Text>
							<View style={tw`px-3 py-1 rounded-full bg-orange-300`}>
								<Text style={tw`text-xs font-semibold text-gray-600`}>Paid</Text>
							</View>
						</View>
						<Text style={tw`text-sm text-gray-500 dark:text-gray-400 mt-1`}>
							{c.date}
						</Text>
						{c.note && (
							<Text style={tw`text-xs text-gray-400 dark:text-gray-500 mt-1`}>
								{c.note}
							</Text>
						)}
					</View>
				))}
			</ScrollView>
		</SafeAreaView>
	);
}
