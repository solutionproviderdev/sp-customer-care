import {
	DarkTheme,
	DefaultTheme,
	ThemeProvider,
} from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack, useNavigation } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';

import { useEffect } from 'react';
import * as NavigationBar from 'expo-navigation-bar';

export default function RootLayout() {
	const navigation = useNavigation();
	const colorScheme = useColorScheme();

	useEffect(() => {
		const apply = () => NavigationBar.setButtonStyleAsync('dark');

		apply(); // initial
		const unsub = navigation.addListener('state', apply); // every focus / tab change
		return unsub;
	}, [navigation, colorScheme]);
	const [loaded] = useFonts({
		SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
	});

	if (!loaded) {
		// Async font loading only occurs in development.
		return null;
	}
	const MyLightTheme = {
		...DefaultTheme,
		colors: {
			...DefaultTheme.colors,
			background: '#046288', // cyan-600
		},
	};

	return (
		<ThemeProvider value={colorScheme === 'light' ? DarkTheme : MyLightTheme}>
			<Stack
				screenOptions={{
					headerStyle: {
						backgroundColor: 'transparent',
					},
					headerTransparent: true,
					presentation: 'modal',
					headerShown: false,
				}}
			>
				<Stack.Screen name="index" />
				<Stack.Screen name="+not-found" />
				<Stack.Screen name="my-project" />
				<Stack.Screen name="project-photos" />
				<Stack.Screen name="approved-docs" />
				<Stack.Screen name="billing-payment" />
				<Stack.Screen name="work-project" />
				<Stack.Screen name="before-after" />
				<Stack.Screen name="assign-contacts" />
				<Stack.Screen name="support-help" />
				<Stack.Screen name="your-review" />
			</Stack>
			<StatusBar style="light" />
		</ThemeProvider>
	);
}
