// import { HeaderWithBack } from '@/components/HeaderWithBack';
// import BigButton from '@/components/ui/BigButton';
// import React from 'react';
// import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import tw from 'twrnc';

// export default function WorkProject() {
// 	const tasks = [
// 		{ title: 'Design Review', status: 'In Progress', dueDate: '2025-09-10' },
// 		{ title: 'Material Selection', status: 'Pending', dueDate: '2025-09-15' },
// 		{ title: 'Site Inspection', status: 'Completed', dueDate: '2025-09-05' },
// 	];

// 	const getStatusColor = (status: string) => {
// 		switch (status) {
// 			case 'Completed':
// 				return ['bg-green-100', 'text-green-800'];
// 			case 'In Progress':
// 				return ['bg-blue-100', 'text-blue-800'];
// 			default:
// 				return ['bg-yellow-100', 'text-yellow-800'];
// 		}
// 	};

// 	return (
// 		<SafeAreaView style={tw`flex-1 px-4 `}>
// 			<HeaderWithBack
// 				title="Work Project"
// 				subtitle="Track your project tasks"
// 			/>

// 			<ScrollView style={tw`flex-1 `}>
// 				{tasks.map((task, index) => (
// 					<TouchableOpacity
// 						key={index}
// 						style={tw`bg-white p-4 rounded-xl border border-gray-200 mb-3 mt-2`}
// 					>
// 						<View style={tw`flex-row justify-between items-center`}>
// 							<Text style={tw`text-gray-800 font-semibold`}>{task.title}</Text>
// 							<View style={tw`px-3 py-1 rounded-full`}>
// 								<Text
// 									style={tw`text-sm ${getStatusColor(task.status)[0]} ${
// 										getStatusColor(task.status)[1]
// 									}`}
// 								>
// 									{task.status}
// 								</Text>
// 							</View>
// 						</View>
// 						<Text style={tw`text-gray-500 mt-2`}>Due: {task.dueDate}</Text>
// 					</TouchableOpacity>
// 				))}
// 			</ScrollView>
// 		</SafeAreaView>
// 	);
// }

// app/work-project.tsx
import React from 'react';
import { View, Text, ScrollView, useColorScheme } from 'react-native';
import { HeaderWithBack } from '@/components/HeaderWithBack';
import tw from 'twrnc';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SafeAreaView } from 'react-native-safe-area-context';

type Task = {
	id: string;
	title: string;
	status: 'Completed' | 'In Progress' | 'Pending';
	dueDate: string;
};

export default function WorkProject() {
	const scheme = useColorScheme();
	tw.setColorScheme(scheme);

	const tasks: Task[] = [
		{
			id: '1',
			title: 'Design Review',
			status: 'Completed',
			dueDate: '2025-09-05',
		},
		{
			id: '2',
			title: 'Material Selection',
			status: 'In Progress',
			dueDate: '2025-09-10',
		},
		{
			id: '3',
			title: 'Site Inspection',
			status: 'Pending',
			dueDate: '2025-09-15',
		},
		{
			id: '4',
			title: 'Buying Materials',
			status: 'Pending',
			dueDate: '2025-09-20',
		},
	];

	const completed = tasks.filter(t => t.status === 'Completed');
	const inProgress = tasks.filter(t => t.status === 'In Progress');
	const pending = tasks.filter(t => t.status === 'Pending');

	const statusDot = (status: string) => {
		switch (status) {
			case 'Completed':
				return tw`bg-green-500`;
			case 'In Progress':
				return tw`bg-cyan-500`;
			default:
				return tw`bg-gray-400`;
		}
	};

	const statusText = (status: string) => {
		switch (status) {
			case 'Completed':
				return 'text-green-700 dark:text-green-300';
			case 'In Progress':
				return 'text-cyan-700 dark:text-cyan-300';
			default:
				return 'text-gray-700 dark:text-gray-300';
		}
	};

	const Section = ({ title, data }: { title: string; data: Task[] }) =>
		data.length === 0 ? null : (
			<View style={tw`mb-6`}>
				<Text style={tw`text-base font-semibold text-white mb-3`}>
					{title}
				</Text>
				{data.map(t => (
					<View key={t.id} style={tw`bg-white rounded-2xl p-4 mb-3  `}>
						{/* Milestone dot + title */}
						<View style={tw`flex-row items-center`}>
							<View
								style={[tw`w-3 h-3 rounded-full mr-3`, statusDot(t.status)]}
							/>
							<Text style={tw`text-base font-semibold text-gray-800 `}>
								{t.title}
							</Text>
						</View>

						{/* Due date */}
						<View style={tw`flex-row items-center mt-2`}>
							<MaterialIcons
								name="event"
								size={14}
								color="#046288"
								style={tw`mr-1`}
							/>
							<Text style={tw`text-xs text-gray-500 dark:text-gray-400`}>
								Due: {t.dueDate}
							</Text>
						</View>

						{/* Status tag */}
						<View
							style={tw`self-start mt-2 px-2 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-900/30`}
						>
							<Text style={[tw`text-xs font-medium`, statusText(t.status)]}>
								{t.status}
							</Text>
						</View>
					</View>
				))}
			</View>
		);

	return (
		<SafeAreaView style={tw`flex-1 px-4 `}>
			<HeaderWithBack title="Work Project" subtitle="Project task milestones" />

			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={tw`pt-4 pb-6`}
			>
				<Section title="✅ Completed" data={completed} />
				<Section title="🔄 In Progress" data={inProgress} />
				<Section title="⏳ Pending" data={pending} />
			</ScrollView>
		</SafeAreaView>
	);
}
