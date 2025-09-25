
// app/my-project.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { HeaderWithBack } from '@/components/HeaderWithBack';
import { router } from 'expo-router';
import tw from 'twrnc';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import BigButton from '@/components/ui/BigButton';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MyProject() {
  const scheme = useColorScheme();
  tw.setColorScheme(scheme);

  const projects = [
    {
      id: 1,
      title: 'Modern Living',
      icon: 'weekend',
      status: 'In Progress',
      room: 'Living-room',
      budget: '$15 k',
      deadline: 'Due 15 Oct',
      startedAt: 'Started 12 Jun',
    },
    {
      id: 2,
      title: 'Kitchen',
      icon: 'kitchen',
      status: 'Completed',
      room: 'Kitchen',
      budget: '$25 k',
      deadline: 'Due 01 Sep',
      startedAt: 'Started 02 May',
    },
    {
      id: 3,
      title: 'Master Bed',
      icon: 'hotel',
      status: 'In Progress',
      room: 'Bedroom',
      budget: '$12 k',
      deadline: 'Due 20 Nov',
      startedAt: 'Started 28 Jul',
    },
    {
      id: 4,
      title: 'Bathroom',
      icon: 'shower',
      status: 'Pending',
      room: 'Bathroom',
      budget: '$8 k',
      deadline: 'Due 05 Dec',
      startedAt: 'Starting 15 Aug',
    },
  ];

  const statusDot = (s: string) =>
    s === 'Completed'
      ? tw`bg-cyan-500`
      : s === 'In Progress'
      ? tw`bg-amber-500`
      : tw`bg-gray-400`;

  return (
		<SafeAreaView style={tw`flex-1 px-4`}>
			<HeaderWithBack
				title="My Projects"
				subtitle="Manage your design projects"
			/>

			<ScrollView contentContainerStyle={tw`pt-4 pb-6`}>
				<View style={tw`flex-1 flex justify-between`}>
					{projects.map(p => (
						<TouchableOpacity
							key={p.id}
							style={tw`bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100 flex-row items-center`}
						>
							{/* LEFT: icon */}
							<View style={tw`mr-4`}>
								<MaterialIcons name={p.icon as any} size={32} color="#046288" />
							</View>

							{/* RIGHT: content */}
							<View style={tw`flex-1`}>
								<Text style={tw`text-base font-semibold text-gray-800`}>
									{p.title}
								</Text>
								<View style={tw`flex-row items-center mt-1`}>
									<View
										style={[tw`w-2 h-2 rounded-full mr-2`, statusDot(p.status)]}
									/>
									<Text style={tw`text-xs text-gray-500`}>{p.status}</Text>
								</View>
								<Text style={tw`text-xs text-gray-400 mt-1`}>
									{p.room} · {p.budget}
								</Text>
								<Text style={tw`text-xs text-gray-400`}>
									{p.startedAt} · {p.deadline}
								</Text>
							</View>
						</TouchableOpacity>
					))}
				</View>
			</ScrollView>

			<BigButton
				title="Create New Project"
				onPress={() => router.push('/create-project')}
			/>
		</SafeAreaView>
	);
}