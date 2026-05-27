import { Link } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'
import { SafeAreaView } from '@/assets/constants/safeArea'


const Subscriptions = () => {
	return (
		<SafeAreaView>
			<Text>Subscriptions</Text>
			<Link
				className='mt-7 px-5 py-3 rounded-2xl bg-border text-[20px]'
				href={'/subscriptions/plan1'}
			>
				Subscriptions
			</Link>
		</SafeAreaView>
	)
}

export default Subscriptions
