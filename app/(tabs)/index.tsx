import { SafeAreaView } from '@/assets/constants/safeArea'
import '@/global.css'
import { Link } from 'expo-router'
import { Text } from 'react-native'

export default function Home() {
	return (
		<SafeAreaView className='flex-1 items-center justify-center bg-background'>
			<Text className='text-xl font-sans-bold text-success'>
				Welcome to Nativewind!
			</Text>
			<Link
				className='px-10 py-7 rounded-2xl bg-border text-[20px]'
				href={'/onboarding'}
			>
				Onborading
			</Link>
			<Link
				className='mt-7 px-5 py-3 rounded-2xl bg-border text-[20px]'
				href={'/(auth)/sign_in'}
			>
				Sign In
			</Link>
			<Link
				className='mt-7 px-5 py-3 rounded-2xl bg-border text-[20px]'
				href={'/(auth)/sign_up'}
			>
				Sign Up
			</Link>
			<Link
				className='mt-7 px-5 py-3 rounded-2xl bg-border text-[20px]'
				href={'/(tabs)/insights'}
			>
				Insights
			</Link>
			<Link
				className='mt-7 px-5 py-3 rounded-2xl bg-border text-[20px]'
				href={'/subscriptions/plan1'}
			>
				Subscriptions
			</Link>
		</SafeAreaView>
	)
}
